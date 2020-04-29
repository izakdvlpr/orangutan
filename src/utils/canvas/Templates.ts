import Canvas from "canvas";

const { createCanvas, loadImage } = Canvas

export default class CanvasTemplates {
  static async getImg(name, format, dir) {    
    if(!name) throw new Error('Enter the name of the image.')
    if(!format.includes(['jpg', 'jpeg', 'png'])) throw new Error('Format invalid.');
    
    const myimg = await loadImage(`src/assets/img/${dir}/${name}.${format}`)
    
    const WIDTH = myimg.width;
    const HEIGHT = myimg.height;
    
    const canvas = createCanvas(WIDTH, HEIGHT);
    const ctx = canvas.getContext('2d');
    
    ctx.drawImage(myimg, 0, 0, WIDTH, HEIGHT);
    
    return canvas.toBuffer('image/jpeg', {
      quality: 0.08
    });
  }
}