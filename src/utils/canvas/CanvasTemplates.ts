import Canvas from 'canvas';

export default class CanvasTemplate {
  static async profile(user) {
    const width = 934;
    const height = 282;

    const canvas = await Canvas.createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    const user_img = await Canvas.loadImage(
      user.displayAvatarURL({ format: 'png' }),
    );

    const bg_main = await Canvas.loadImage(
      'https://cdn.discordapp.com/attachments/622562065642553344/623296962393014282/background.png',
    );
    const sub_bg = await Canvas.loadImage(
      'https://cdn.discordapp.com/attachments/623259790839119928/623314110448402452/sub_background.png',
    );

    // Backgrounds
    ctx.drawImage(bg_main, 0, 0, width, height);
    ctx.drawImage(sub_bg, 0, 0, width, height);

    // Avatar
    ctx.drawImage(user_img, 60, 65, 150, 150);

    // Status Background
    ctx.fillStyle = '#151515';
    ctx.circle(200, 210, 25, 0, Math.PI * 2);

    // Status Color
    const status_colors = {
      online: '#43b581',
      dnd: '#f04747',
      idle: '#faa61a',
      offline: '#747f8d',
      streaming: '#593695',
    };

    ctx.fillStyle = status_colors[user.presence.status];
    ctx.circle(200, 210, 15, 0, Math.PI * 2);

    // Name
    ctx.font = '50px Arial;';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(user.username, 250, 130, 200, 200);

    // Driscriminator
    ctx.font = '30px Arial;';
    ctx.fillStyle = '#7f8384';
    ctx.fillText(`#${user.discriminator}`, 250, 170, 200, 200);

    return canvas.toBuffer();
  }
}
