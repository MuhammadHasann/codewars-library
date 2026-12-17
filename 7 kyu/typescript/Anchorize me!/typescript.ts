export const anchorize = (text: string): string =>
  text.replace(
    /\b(https?|ftps?|file|smb):\/\/[^\s!]+/gi,
    (url) => `<a href="${url}">${url}</a>`,
  );
