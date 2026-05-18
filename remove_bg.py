import os
from PIL import Image

def remove_white_bg(img_path):
    print(f"Processing background removal for: {img_path}")
    if not os.path.exists(img_path):
        print(f"Error: {img_path} does not exist!")
        return False
        
    try:
        img = Image.open(img_path)
        img = img.convert("RGBA")
        
        datas = img.getdata()
        new_data = []
        
        for item in datas:
            # If the pixel is white or very close to white (R, G, B > 230)
            if item[0] > 235 and item[1] > 235 and item[2] > 235:
                # Set alpha to 0 (fully transparent)
                new_data.append((255, 255, 255, 0))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        
        # Save the updated image
        img.save(img_path, "PNG")
        print(f"Successfully removed background from: {img_path}")
        return True
    except Exception as e:
        print(f"Failed to remove background: {e}")
        return False

# Paths to the two logo copies in public folders
logo1 = os.path.abspath("trans/public/logo.png")
logo2 = os.path.abspath("transventure/public/logo.png")

remove_white_bg(logo1)
remove_white_bg(logo2)
