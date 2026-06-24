String.prototype.eightBitNumber = function (): boolean {
  return /^(0|[1-9]\d*)$/.test(this.toString()) && +this <= 255;
};
