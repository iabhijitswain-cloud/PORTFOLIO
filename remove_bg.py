from rembg import remove
from PIL import Image

input_path = 'public/img/hero/my-pic.jpeg'
output_path = 'public/img/hero/my-pic.png'

input_image = Image.open(input_path)
output_image = remove(input_image)
output_image.save(output_path)
