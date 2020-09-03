// @ts-nocheck

import { createCanvas, loadImage } from 'canvas';
import path from 'path';
import { rgba, shade } from 'polished';

import CanvasUtils, { ALIGN } from './CanvasUtils';
import Constants from './Constants';
import MiscUtils from './MiscUtils';
import { level } from 'chalk';

export default class CanvasTemplate {
  static async profile(user, userDocument) {
    const WIDTH = 1000;
    const HEIGHT = 900;

    const AVATAR_SIZE = 250;

    const INNER_MARGIN = 20;

    const FONTS = (() => {
      const BOLD = '"Exo 2 Bold"';
      const MEDIUM = '"Exo 2 Medium"';
      const REGULAR = '"Exo 2 Regular"';

      return {
        USERNAME: `45px ${BOLD}`,
        DISCRIMINATOR: `35px ${REGULAR}`,
        XP_LABEL: `25px ${BOLD}`,
        INFO_LABEL: `25px ${MEDIUM}`,
        INFO_VALUE: `30px ${BOLD}`,
        ABOUT_LABEL: `35px ${BOLD}`,
        ABOUT_VALUE: `25px ${REGULAR}`,
      };
    })();

    const {
      money,
      globalXp,
      globalLevel,
      personalText,
      favColor,
      rep,
    } = userDocument;
    const IMAGE_ASSETS = Promise.all([
      loadImage(user.displayAvatarURL({ format: 'png', size: 512 })),
      loadImage(path.resolve(__dirname, '..', Constants.COINS_PNG)),
      loadImage(path.resolve(__dirname, '..', Constants.MEDAL_PNG)),
      loadImage(path.resolve(__dirname, '..', Constants.LEVEL_PNG)),
      loadImage(
        path.resolve(__dirname, '..', Constants.DEFAULT_BACKGROUND_PNG),
      ),
    ]);

    const TEXTCOLOR = '#FFF';

    const canvas = createCanvas(WIDTH, HEIGHT);
    const ctx = canvas.getContext('2d');

    // Card drawing
    // Blurple rectangle
    const CARD_MARGIN = 364;
    ctx.fillStyle = rgba(favColor, 0.76);
    ctx.fillRect(0, CARD_MARGIN, WIDTH, HEIGHT - CARD_MARGIN);

    // Profile
    ctx.fillStyle = TEXTCOLOR;
    const PROFILE_X = INNER_MARGIN * 5 + AVATAR_SIZE;
    const PROFILE_Y = CARD_MARGIN * 1 + 70;

    // Username
    const username = ctx.write(
      MiscUtils.reduceString(user.username),
      PROFILE_X,
      PROFILE_Y,
      FONTS.USERNAME,
      ALIGN.BOTTOM_LEFT,
    );

    ctx.fillStyle = shade(0.3, favColor);
    ctx.write(
      `#${user.discriminator}`,
      username.rightX,
      username.bottomY,
      FONTS.DISCRIMINATOR,
      ALIGN.BOTTOM_LEFT,
    );

    // XP
    const TOTAL_XP = 910 * globalLevel + 1;
    const XP = globalXp;
    const MAX = TOTAL_XP;
    const VAL = XP;

    const XP_FILL = Math.min(Math.max(VAL / MAX, 0), 1);

    // XP Label
    const XP_X = INNER_MARGIN * 5 + AVATAR_SIZE;
    const XP_Y = CARD_MARGIN * 1 + 110;

    ctx.fillStyle = TEXTCOLOR;
    ctx.write(`${XP}/${TOTAL_XP} XP`, XP_X, XP_Y, FONTS.XP_LABEL);

    // XP Bar
    ctx.fillStyle = shade(0.3, favColor);
    const XP_BAR_HEIGHT = 31;
    const XP_BAR_WIDTH = 610;
    const XP_BAR_X = INNER_MARGIN * 5 + AVATAR_SIZE;
    const XP_BAR_Y = CARD_MARGIN - XP_BAR_HEIGHT * 0.5;
    ctx.fillRect(XP_BAR_X, XP_BAR_Y + 140, XP_BAR_WIDTH, XP_BAR_HEIGHT);

    // XP Bar current
    ctx.fillStyle = favColor;
    ctx.fillRect(
      XP_BAR_X,
      XP_BAR_Y + 140,
      XP_FILL * XP_BAR_WIDTH,
      XP_BAR_HEIGHT,
    );

    // Sections
    const SECTION_INNER_MARGIN = 16;
    // Info sections
    const INFO_WIDTH = 339;
    const INFO_HEIGHT = 87;
    const INFO_X = 600;
    const INFO_Y = HEIGHT - INNER_MARGIN;

    const ICON_SIZE = 70;
    const ICON_Y = INFO_Y + INFO_HEIGHT * 0.5 - ICON_SIZE * 0.5;

    // About section
    const ABOUT_WIDTH = 575 - INNER_MARGIN * 2;
    const ABOUT_HEIGHT = 310;
    const ABOUT_Y = INFO_Y - INNER_MARGIN - ABOUT_HEIGHT;
    ctx.fillStyle = shade(0.3, favColor);
    ctx.roundRect(
      INNER_MARGIN + 20,
      ABOUT_Y,
      ABOUT_WIDTH,
      ABOUT_HEIGHT,
      30,
      true,
      false,
    );

    ctx.fillStyle = TEXTCOLOR;
    const about = ctx.write(
      'Sobre mim',
      SECTION_INNER_MARGIN * 4,
      ABOUT_Y + SECTION_INNER_MARGIN * 1.5,
      FONTS.ABOUT_LABEL,
      ALIGN.TOP_LEFT,
    );

    ctx.writeParagraph(
      personalText,
      FONTS.ABOUT_VALUE,
      about.leftX,
      about.bottomY + INNER_MARGIN * 1,
      ABOUT_WIDTH - INNER_MARGIN,
      ABOUT_Y + ABOUT_HEIGHT - INNER_MARGIN,
    );

    // Coins
    const COINS_X = INFO_X + INNER_MARGIN;
    const COINS_Y = INFO_Y - INNER_MARGIN - ABOUT_HEIGHT;
    const COINS_TEXT_X = COINS_X + SECTION_INNER_MARGIN + ICON_SIZE - 7 + 50;
    const COINS_TEXT_Y = INFO_X - INNER_MARGIN + 8;
    ctx.fillStyle = shade(0.3, favColor);
    ctx.roundRect(COINS_X, COINS_Y, INFO_WIDTH, INFO_HEIGHT, 30, true, false);
    ctx.fillStyle = TEXTCOLOR;
    ctx.write(
      'Coins',
      COINS_TEXT_X,
      COINS_TEXT_Y,
      FONTS.INFO_LABEL,
      ALIGN.BOTTOM_LEFT,
    );
    ctx.write(
      money,
      COINS_TEXT_X,
      COINS_TEXT_Y + 8,
      FONTS.INFO_VALUE,
      ALIGN.TOP_LEFT,
    );

    // Reputation
    const REP_X = INFO_X + INNER_MARGIN;
    const REP_Y = INFO_Y - INNER_MARGIN - ABOUT_HEIGHT;
    const REP_TEXT_X = REP_X + SECTION_INNER_MARGIN + ICON_SIZE - 7 + 50;
    const REP_TEXT_Y = INFO_X - INNER_MARGIN + 8;
    ctx.fillStyle = shade(0.3, favColor);
    ctx.roundRect(
      REP_X,
      REP_Y + INFO_HEIGHT + INNER_MARGIN,
      INFO_WIDTH,
      INFO_HEIGHT,
      30,
      true,
      false,
    );
    ctx.fillStyle = TEXTCOLOR;
    ctx.write(
      'Reputação',
      REP_TEXT_X,
      REP_TEXT_Y + INFO_HEIGHT + INNER_MARGIN,
      FONTS.INFO_LABEL,
      ALIGN.BOTTOM_LEFT,
    );
    ctx.write(
      rep,
      REP_TEXT_X,
      REP_TEXT_Y + 8 + INFO_HEIGHT + INNER_MARGIN,
      FONTS.INFO_VALUE,
      ALIGN.TOP_LEFT,
    );

    // Level
    const LEVEL_X = INFO_X + INNER_MARGIN;
    const LEVEL_Y = INFO_Y - INNER_MARGIN - ABOUT_HEIGHT;
    const LEVEL_TEXT_X = REP_X + SECTION_INNER_MARGIN + ICON_SIZE - 7 + 50;
    const LEVEL_TEXT_Y = INFO_X - INNER_MARGIN + 8;
    ctx.fillStyle = shade(0.3, favColor);
    ctx.roundRect(
      LEVEL_X,
      LEVEL_Y + INFO_HEIGHT * 2 + INNER_MARGIN * 2,
      INFO_WIDTH,
      INFO_HEIGHT,
      30,
      true,
      false,
    );
    ctx.fillStyle = TEXTCOLOR;
    ctx.write(
      'Nível',
      LEVEL_TEXT_X,
      LEVEL_TEXT_Y + INFO_HEIGHT * 2 + INNER_MARGIN * 2,
      FONTS.INFO_LABEL,
      ALIGN.BOTTOM_LEFT,
    );
    ctx.write(
      level,
      LEVEL_TEXT_X,
      LEVEL_TEXT_Y + 8 + INFO_HEIGHT * 2 + INNER_MARGIN * 2,
      FONTS.INFO_VALUE,
      ALIGN.TOP_LEFT,
    );

    const [
      avatarImage,
      coinsImage,
      medalImage,
      levelIamge,
      backgroundImage,
    ] = await IMAGE_ASSETS;

    const AVATAR_HALF = AVATAR_SIZE * 0.5;
    const AVATAR_Y = CARD_MARGIN - AVATAR_SIZE * 0.5;
    // Avatar Background
    ctx.fillStyle = shade(0.3, favColor);
    ctx.circle(
      INNER_MARGIN + AVATAR_HALF + 39,
      AVATAR_Y + AVATAR_HALF,
      AVATAR_HALF + 25,
      0,
      Math.PI * 2,
    );

    // Avatar
    ctx.roundImage(
      avatarImage,
      INNER_MARGIN + 39,
      AVATAR_Y,
      AVATAR_SIZE,
      AVATAR_SIZE,
    );

    // Info section
    ctx.drawIcon(
      coinsImage,
      COINS_X + 40,
      COINS_Y + 8,
      ICON_SIZE,
      ICON_SIZE,
      TEXTCOLOR,
    );

    ctx.drawIcon(
      medalImage,
      REP_X + 40,
      REP_Y + 8 + INFO_HEIGHT + INNER_MARGIN,
      ICON_SIZE,
      ICON_SIZE,
      TEXTCOLOR,
    );

    ctx.drawIcon(
      levelIamge,
      LEVEL_X + 40,
      LEVEL_Y + 8 + INFO_HEIGHT * 2 + INNER_MARGIN * 2,
      ICON_SIZE,
      ICON_SIZE,
      TEXTCOLOR,
    );

    // Background image
    ctx.globalCompositeOperation = 'destination-over';
    ctx.drawImage(backgroundImage, 0, 0, WIDTH, HEIGHT);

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
