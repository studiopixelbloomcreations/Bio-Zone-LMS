export function cn(...classes: (string | undefined | boolean | null | { [key: string]: boolean | undefined })[]) {
  return classes
    .filter((c) => c)
    .flatMap((c) => {
      if (typeof c === "object" && c !== null) {
        return Object.entries(c)
          .filter(([, val]) => val)
          .map(([key]) => key);
      }
      return [c];
    })
    .join(" ");
}