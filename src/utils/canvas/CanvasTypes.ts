import { CanvasRenderingContext2D, createCanvas } from 'canvas';

const ALIGN = {
  TOP_LEFT: 1,
  TOP_CENTER: 2,
  TOP_RIGHT: 3,
  CENTER_RIGHT: 4,
  BOTTOM_RIGHT: 5,
  BOTTOM_CENTER: 6,
  BOTTOM_LEFT: 7,
  CENTER_LEFT: 8,
  CENTER: 9,
};

export default class ProtoTypes {
  static start() {
    const self = this;

    (String.prototype.testInvite = function testInvite() {
      let message = this;
      if (typeof message !== 'string')
        throw new Error(
          'A mensagem não é string, foi recebido ' + typeof message,
        );
      let a = message.match(
        RegExp(
          '(?:https?://)?discord(?:app.com/invite|.gg)/(?<code>[a-z0-9-]+)',
          'g',
        ),
      );
      if (a === null) {
        return false;
      } else if (a.length > 0) {
        return true;
      } else {
        return false;
      }
      return a ? (a < 1 ? false : true) : false;
    }),
      (CanvasRenderingContext2D.prototype.drawBlurredImage = function (
        image,
        blur,
        imageX,
        imageY,
        w = image.width,
        h = image.height,
      ) {
        const canvas = createCanvas(w, h);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image, 0, 0, w, h);
        ctx.blur(blur);
        this.drawImage(canvas, imageX, imageY, w, h);
      });

    CanvasRenderingContext2D.prototype.blur = function (blur) {
      const delta = 5;
      const alphaLeft = 1 / (2 * Math.PI * delta * delta);
      const step = blur < 3 ? 1 : 2;
      let sum = 0;
      for (let y = -blur; y <= blur; y += step) {
        for (let x = -blur; x <= blur; x += step) {
          let weight =
            alphaLeft * Math.exp(-(x * x + y * y) / (2 * delta * delta));
          sum += weight;
        }
      }
      for (let y = -blur; y <= blur; y += step) {
        for (let x = -blur; x <= blur; x += step) {
          this.globalAlpha =
            ((alphaLeft * Math.exp(-(x * x + y * y) / (2 * delta * delta))) /
              sum) *
            blur;
          this.drawImage(this.canvas, x, y);
        }
      }
      this.globalAlpha = 1;
    };

    CanvasRenderingContext2D.prototype.roundImage = function (
      img,
      x,
      y,
      w,
      h,
      r,
    ) {
      this.drawImage(this.roundImageCanvas(img, w, h, r), x, y, w, h);
      return this;
    };

    CanvasRenderingContext2D.prototype.roundImageCanvas = function (
      img,
      w = img.width,
      h = img.height,
      r = w * 0.5,
    ) {
      const canvas = createCanvas(w, h);
      const ctx = canvas.getContext('2d');

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(img, 0, 0, w, h);

      ctx.fillStyle = '#fff';
      ctx.globalCompositeOperation = 'destination-in';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2, true);
      ctx.closePath();
      ctx.fill();

      return canvas;
    };

    (CanvasRenderingContext2D.prototype.circle = function (
      x,
      y,
      r,
      a1,
      a2,
      fill = true,
      stroke = false,
    ) {
      this.beginPath();
      this.arc(x, y, r, a1, a2, true);
      this.closePath();
      if (fill) this.fill();
      if (stroke) this.stroke();
      return this;
    }),
      (CanvasRenderingContext2D.prototype.roundRect = function roundRect(
        x,
        y,
        width,
        height,
        radius,
        fill,
        stroke,
      ) {
        if (typeof stroke == 'undefined') {
          stroke = true;
        }
        if (typeof radius === 'undefined') {
          radius = 5;
        }
        if (typeof radius === 'number') {
          radius = { tl: radius, tr: radius, br: radius, bl: radius };
        } else {
          var defaultRadius = { tl: 0, tr: 0, br: 0, bl: 0 };
          for (var side in defaultRadius) {
            radius[side] = radius[side] || defaultRadius[side];
          }
        }
        this.beginPath();
        this.moveTo(x + radius.tl, y);
        this.lineTo(x + width - radius.tr, y);
        this.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
        this.lineTo(x + width, y + height - radius.br);
        this.quadraticCurveTo(
          x + width,
          y + height,
          x + width - radius.br,
          y + height,
        );
        this.lineTo(x + radius.bl, y + height);
        this.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
        this.lineTo(x, y + radius.tl);
        this.quadraticCurveTo(x, y, x + radius.tl, y);
        this.closePath();
        if (fill) {
          this.fill();
        }
        if (stroke) {
          this.stroke();
        }
      }),
      (CanvasRenderingContext2D.prototype.write = function (
        text,
        x,
        y,
        font = '12px "Montserrat"',
        align = ALIGN.BOTTOM_LEFT,
      ) {
        this.font = font;
        const { width, height } = self.measureText(this, font, text);
        const { x: realX, y: realY } = self.resolveAlign(
          x,
          y,
          width,
          height,
          align,
        );
        this.fillText(text, realX, realY);
        return {
          leftX: realX,
          rightX: realX + width,
          bottomY: realY,
          topY: realY - height,
          centerX: realX + width * 0.5,
          centerY: realY - height * 0.5,
          width,
          height,
        };
      });
  }

  static measureText(ctx, font, text) {
    ctx.font = font;
    const measure = ctx.measureText(text);
    return {
      width: measure.width,
      height: measure.actualBoundingBoxAscent,
    };
  }

  static resolveAlign(x, y, width, height, align) {
    const realCoords = { x, y };
    switch (align) {
      case ALIGN.TOP_LEFT:
        realCoords.y = y + height;
        break;
      case ALIGN.TOP_CENTER:
        realCoords.x = x - width * 0.5;
        realCoords.y = y + height;
        break;
      case ALIGN.TOP_RIGHT:
        realCoords.x = x - width;
        realCoords.y = y + height;
        break;
      case ALIGN.CENTER_RIGHT:
        realCoords.x = x - width;
        realCoords.y = y + height * 0.5;
        break;
      case ALIGN.BOTTOM_RIGHT:
        realCoords.x = x - width;
        break;
      case ALIGN.BOTTOM_CENTER:
        realCoords.x = x - width * 0.5;
        break;
      case ALIGN.CENTER_LEFT:
        realCoords.y = y + height * 0.5;
        break;
      case ALIGN.CENTER:
        realCoords.x = x - width * 0.5;
        realCoords.y = y + height * 0.5;
        break;
    }
    return realCoords;
  }
};
