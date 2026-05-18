import os
import re
import json
import urllib.parse
import requests
from bs4 import BeautifulSoup

# Define base URL and target domain
BASE_URL = "https://trans-venture.in/"
DOMAIN = "trans-venture.in"
OUTPUT_DIR = os.path.abspath("scraped_content")
IMAGES_DIR = os.path.join(OUTPUT_DIR, "images")
PAGES_DIR = os.path.join(OUTPUT_DIR, "pages")

# Create output directories
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(IMAGES_DIR, exist_ok=True)
os.makedirs(PAGES_DIR, exist_ok=True)

# Headers to look like a real browser
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.5",
}

# Sets to keep track of progress
visited_urls = set()
urls_to_visit = [BASE_URL]
scraped_data = {}
image_download_map = {} # maps remote_url -> local_filename

def clean_filename(url):
    """Generate a clean safe filename from a URL or path."""
    parsed = urllib.parse.urlparse(url)
    path = parsed.path
    if not path or path == "/":
        return "index"
    
    # Remove trailing slash
    if path.endswith("/"):
        path = path[:-1]
        
    # Replace slashes and unsafe characters with underscores
    clean = re.sub(r'[^a-zA-Z0-9_\-]', '_', path)
    if clean.startswith("_"):
        clean = clean[1:]
    return clean if clean else "index"

def sanitize_img_filename(url):
    """Generate a safe filename for images."""
    parsed = urllib.parse.urlparse(url)
    filename = os.path.basename(parsed.path)
    if not filename:
        return f"img_{hash(url) & 0xffffffff}"
    
    # Separate name and extension
    name, ext = os.path.splitext(filename)
    if not ext:
        ext = ".jpg" # fallback
    
    # Limit length of extension and name
    ext = ext[:5].lower()
    clean_name = re.sub(r'[^a-zA-Z0-9_\-]', '_', name)
    return f"{clean_name[:50]}{ext}"

def download_image(img_url, page_url):
    """Download an image and return the local path relative to output directory."""
    full_url = urllib.parse.urljoin(page_url, img_url)
    
    # Skip tracking / analytics / base64 inline images
    if full_url.startswith("data:image"):
        return "[inline base64 image]"
        
    if full_url in image_download_map:
        return image_download_map[full_url]
        
    try:
        print(f"  Downloading image: {full_url}")
        res = requests.get(full_url, headers=HEADERS, timeout=15, verify=False)
        if res.status_code == 200:
            local_name = sanitize_img_filename(full_url)
            # Ensure unique filename
            base_name, ext = os.path.splitext(local_name)
            counter = 1
            while os.path.exists(os.path.join(IMAGES_DIR, local_name)):
                local_name = f"{base_name}_{counter}{ext}"
                counter += 1
                
            local_path = os.path.join(IMAGES_DIR, local_name)
            with open(local_path, "wb") as f:
                f.write(res.content)
                
            relative_path = os.path.join("images", local_name)
            image_download_map[full_url] = relative_path
            return relative_path
    except Exception as e:
        print(f"  Failed to download image {full_url}: {e}")
        
    return None

def extract_meta(soup):
    """Extract all SEO metadata from the page soup."""
    meta_info = {
        "title": "",
        "description": "",
        "keywords": "",
        "og_title": "",
        "og_description": "",
        "og_image": "",
        "og_url": "",
        "twitter_card": "",
        "robots": "",
        "viewport": ""
    }
    
    if soup.title:
        meta_info["title"] = soup.title.string.strip() if soup.title.string else ""
        
    for tag in soup.find_all("meta"):
        attrs = tag.attrs
        name = attrs.get("name", "").lower()
        prop = attrs.get("property", "").lower()
        content = attrs.get("content", "").strip() if attrs.get("content") else ""
        
        if not content:
            continue
            
        if name == "description":
            meta_info["description"] = content
        elif name == "keywords":
            meta_info["keywords"] = content
        elif name == "robots":
            meta_info["robots"] = content
        elif name == "viewport":
            meta_info["viewport"] = content
        elif prop == "og:title":
            meta_info["og_title"] = content
        elif prop == "og:description":
            meta_info["og_description"] = content
        elif prop == "og:image":
            meta_info["og_image"] = content
        elif prop == "og:url":
            meta_info["og_url"] = content
        elif name == "twitter:card":
            meta_info["twitter_card"] = content
            
    return meta_info

def extract_structure_and_text(soup):
    """Extract structural layout, headers, paragraphs and text contents."""
    blocks = []
    
    # Find heading and paragraphs
    for tag in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6", "p", "li"]):
        # Skip tags inside headers or footers if we want to focus on body content
        # but let's keep them and record their container class
        parent_tags = [p.name for p in tag.parents]
        if 'header' in parent_tags or 'footer' in parent_tags:
            role = "nav/footer"
        else:
            role = "body"
            
        text = tag.get_text().strip()
        # Clean double spacing
        text = re.sub(r'\s+', ' ', text)
        
        if text and len(text) > 1:
            blocks.append({
                "type": tag.name,
                "text": text,
                "role": role
            })
            
    return blocks

def scrape_page(url):
    """Scrape a single page URL."""
    try:
        print(f"Scraping page: {url}")
        res = requests.get(url, headers=HEADERS, timeout=15, verify=False)
        
        if res.status_code != 200:
            print(f"Error {res.status_code} loading {url}")
            return None
            
        content_type = res.headers.get("Content-Type", "")
        if "text/html" not in content_type:
            print(f"Skipping non-HTML page of type {content_type}")
            return None
            
        soup = BeautifulSoup(res.text, "html.parser")
        
        # 1. SEO Meta Extraction
        seo = extract_meta(soup)
        
        # 2. Extract structured content blocks
        content_blocks = extract_structure_and_text(soup)
        
        # 3. Find and download images
        images = []
        for img in soup.find_all("img"):
            src = img.get("src")
            if not src:
                continue
                
            alt = img.get("alt", "").strip()
            title = img.get("title", "").strip()
            
            local_path = download_image(src, url)
            
            images.append({
                "original_src": src,
                "local_path": local_path,
                "alt": alt,
                "title": title
            })
            
        # 4. Extract links for further crawling
        links = []
        for a in soup.find_all("a", href=True):
            href = a["href"].strip()
            # Resolve relative URLs
            full_href = urllib.parse.urljoin(url, href)
            # Normalize url (remove fragments)
            full_href = urllib.parse.urljoin(full_href, urllib.parse.urlparse(full_href).path)
            
            # Check if internal link
            parsed_href = urllib.parse.urlparse(full_href)
            if DOMAIN in parsed_href.netloc or (not parsed_href.netloc and DOMAIN in url):
                # Avoid non-page URLs like pdfs, docx, zip or tel/mailto links
                ext = os.path.splitext(parsed_href.path)[1].lower()
                if ext not in [".pdf", ".png", ".jpg", ".jpeg", ".zip", ".docx", ".xlsx", ".pptx", ".mp4", ".gif"]:
                    if not full_href.startswith(("mailto:", "tel:", "javascript:")):
                        links.append(full_href)
                        
        return {
            "url": url,
            "seo": seo,
            "content_blocks": content_blocks,
            "images": images,
            "links": list(set(links))
        }
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return None

def write_markdown_page(url, data):
    """Write a beautifully formatted Markdown report for this page's scraped details."""
    filename = clean_filename(url) + ".md"
    filepath = os.path.join(PAGES_DIR, filename)
    
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(f"# Page Report: {url}\n\n")
        
        # SEO Section
        f.write("## 🔍 SEO & Meta Audit\n\n")
        f.write("| Element | Content | Status |\n")
        f.write("| --- | --- | --- |\n")
        
        title = data["seo"]["title"]
        title_status = "✅ OK" if 30 <= len(title) <= 60 else "⚠️ Needs work (Length: {})".format(len(title))
        f.write(f"| **Title Tag** | `{title}` | {title_status} |\n")
        
        desc = data["seo"]["description"]
        desc_status = "✅ OK" if 120 <= len(desc) <= 160 else "⚠️ Needs work (Length: {})".format(len(desc))
        if not desc:
            desc_status = "❌ MISSING"
        f.write(f"| **Meta Description** | `{desc}` | {desc_status} |\n")
        
        f.write(f"| **Keywords** | `{data['seo']['keywords']}` | - |\n")
        f.write(f"| **OG:Title** | `{data['seo']['og_title']}` | - |\n")
        f.write(f"| **OG:Description** | `{data['seo']['og_description']}` | - |\n")
        f.write(f"| **OG:Image** | `{data['seo']['og_image']}` | - |\n")
        f.write(f"| **Robots Tag** | `{data['seo']['robots']}` | - |\n")
        f.write("\n")
        
        # Text Content Section
        f.write("## 📝 Document Content & Text Hierarchy\n\n")
        for block in data["content_blocks"]:
            t = block["type"]
            role = block["role"]
            text = block["text"]
            
            # Format text based on structure
            if t == "h1":
                f.write(f"# {text}\n\n")
            elif t == "h2":
                f.write(f"## {text}\n\n")
            elif t == "h3":
                f.write(f"### {text}\n\n")
            elif t == "h4":
                f.write(f"#### {text}\n\n")
            elif t == "h5" or t == "h6":
                f.write(f"##### {text}\n\n")
            elif t == "p":
                f.write(f"{text}\n\n")
            elif t == "li":
                f.write(f"- {text}\n")
        f.write("\n")
        
        # Images Section
        f.write("## 🖼️ Page Images ({})\n\n".format(len(data["images"])))
        if not data["images"]:
            f.write("*No images found on this page.*\n\n")
        else:
            f.write("| Preview | Local Path | Original URL | Alt Text | Title |\n")
            f.write("| --- | --- | --- | --- | --- |\n")
            for img in data["images"]:
                local_path = img["local_path"]
                if local_path and not local_path.startswith("["):
                    # We can use relative path to display image in markdown!
                    # Path needs to go up one directory to scraped_content/
                    rel_img = f"../{local_path.replace(os.sep, '/')}"
                    preview = f"![Alt: {img['alt'] or 'None'}]({rel_img})"
                else:
                    preview = "❌ No Local File"
                    rel_img = "N/A"
                    
                f.write(f"| {preview} | `{img['local_path']}` | [link]({img['original_src']}) | `{img['alt']}` | `{img['title']}` |\n")
            f.write("\n")
            
        print(f"  Saved page report: {filepath}")

# Start Crawling
print(f"Starting crawl of {BASE_URL}...")
# Suppress SSL InsecurePlatformWarning (since we might verify=False)
requests.packages.urllib3.disable_warnings(requests.packages.urllib3.exceptions.InsecureRequestWarning)

while urls_to_visit:
    current_url = urls_to_visit.pop(0)
    
    # Normalize current URL to avoid dupes due to trailing slashes
    if current_url.endswith("/") and current_url != BASE_URL:
        norm_url = current_url[:-1]
    else:
        norm_url = current_url
        
    # Check if visited (normalized version)
    if norm_url in visited_urls:
        continue
        
    visited_urls.add(norm_url)
    
    data = scrape_page(current_url)
    if data:
        scraped_data[norm_url] = data
        write_markdown_page(current_url, data)
        
        # Add new links to visit
        for link in data["links"]:
            # Normalize child link for comparison
            c_link = link[:-1] if link.endswith("/") and link != BASE_URL else link
            if c_link not in visited_urls and link not in urls_to_visit:
                urls_to_visit.append(link)

# Write Master JSON File
master_report_path = os.path.join(OUTPUT_DIR, "master_report.json")
with open(master_report_path, "w", encoding="utf-8") as f:
    # Serialize, omitting the full 'links' array to keep the JSON concise and clean
    clean_master = {}
    for url, details in scraped_data.items():
        clean_master[url] = {
            "url": details["url"],
            "seo": details["seo"],
            "content_blocks": details["content_blocks"],
            "images": details["images"]
        }
    json.dump(clean_master, f, indent=2, ensure_ascii=False)

print("\n==================================================")
print(f"Crawl and scrape complete!")
print(f"Total pages scraped: {len(scraped_data)}")
print(f"Images downloaded and stored: {len(image_download_map)}")
print(f"Master report saved at: {master_report_path}")
print("==================================================")
