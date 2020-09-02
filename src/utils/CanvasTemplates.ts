import { createCanvas, loadImage, Image } from 'canvas';
import path from 'path';

import { ALIGN, measureText } from './CanvasUtils';
import Constants from './Constants';

export default class CanvasTemplate {
  static async profile(user) {
    const WIDTH = 1000;
    const HEIGHT = 900;

    const AVATAR_SIZE = 300;

    const INNER_MARGIN = 20;

    const FONTS = (() => {
      const BOLD = '"Exo 2 Bold"';
      const MEDIUM = '"Exo 2 Medium"';
      const REGULAR = '"Exo 2 Regular"';

      return {
        USERNAME: `45px ${BOLD}`,
        DISCRIMINATOR: `45px ${REGULAR}`,
        XP_LABEL: `30px ${BOLD}`,
        INFO_LABEL: `25px ${MEDIUM}`,
        INFO_VALUE: `30px ${BOLD}`,
        ABOUT_LABEL: `35px ${BOLD}`,
        ABOUT_VALUE: `25px ${REGULAR}`,
      };
    })();

    const IMAGE_ASSETS = Promise.all([
      loadImage(user.displayAvatarURL({ format: 'png' })),
      loadImage(path.resolve(__dirname, '..', Constants.COINS_PNG)),
      loadImage(path.resolve(__dirname, '..', Constants.MEDAL_PNG)),
      loadImage(path.resolve(__dirname, '..', Constants.LEVEL_PNG)),
      loadImage(path.resolve(__dirname, '..', Constants.DEFAULT_BACKGROUND_PNG)),
    ]);

    const canvas = createCanvas(WIDTH, HEIGHT);
    const ctx = canvas.getContext('2d');

    const [
      avatarImage,
      coinsImage,
      medalImage,
      levelIamge,
      backgroundImage,
    ] = await IMAGE_ASSETS;

    // Background image
    ctx.globalCompositeOperation = 'destination-over'
    ctx.drawImage(backgroundImage, 0, 0, WIDTH, HEIGHT)

    // Modal
    ctx.fillStyle = '#FFFFFF'
    ctx.globalCompositeOperation = 'destination-in'
    ctx.roundRect(0, 0, WIDTH, HEIGHT, 10, true)

    return canvas.toBuffer();
  }

  static async rank(user) {
    const width = 934;
    const height = 282;

    const canvas = await createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    const user_img = await loadImage(user.displayAvatarURL({ format: 'png' }));

    const bg_main = await loadImage(
      'https://cdn.discordapp.com/attachments/622562065642553344/623296962393014282/background.png',
    );
    const sub_bg = await loadImage(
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
    ctx.fillText(user.username, 250, 130, 200);

    // Driscriminator
    ctx.font = '30px Arial;';
    ctx.fillStyle = '#7f8384';
    ctx.fillText(`#${user.discriminator}`, 250, 170, 200);

    return canvas.toBuffer();
  }
}
