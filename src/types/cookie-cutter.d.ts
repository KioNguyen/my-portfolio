declare module "cookie-cutter" {
  const cookieCutter: {
    get: (name: string) => string | undefined;
    set: (name: string, value: string) => void;
  };
  export default cookieCutter;
}
