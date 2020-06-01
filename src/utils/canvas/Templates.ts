import { createCanvas, loadImage } from "canvas";
import fetch from "node-fetch";

export default class CanvasTemplates {   
  static async avatar(avatar): Promise<Buffer> {
    const canvas = createCanvas(128, 128);
    const ctx = canvas.getContext("2d");

    const getter = await fetch(avatar).then(res => res.buffer());
    const Avatar = await loadImage(getter);
    
    ctx.drawImage(Avatar, 0, 0, 128, 128);

    return canvas.toBuffer();
  }
 
  static async getImg(name, format, dir): Promise<Buffer> {    
    if(!name) throw new Error("Enter the name of the image.")
    if(!format.includes(["jpg", "jpeg", "png"])) throw new Error("Format invalid.");
    
    const myimg = await loadImage(`src/assets/img/${dir}/${name}.${format}`)
    
    const WIDTH = myimg.width;
    const HEIGHT = myimg.height;
    
    const canvas = createCanvas(WIDTH, HEIGHT);
    const ctx = canvas.getContext("2d");
    
    ctx.drawImage(myimg, 0, 0, WIDTH, HEIGHT);
    
    return canvas.toBuffer("image/jpeg", {
      quality: 0.08
    });
  }
}