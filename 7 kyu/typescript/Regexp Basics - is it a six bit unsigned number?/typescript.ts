String.prototype.sixBitNumber = function (): boolean {
  return /^(0|[1-9]\d*)$/.test(this.toString()) && +this <= 63;
};
