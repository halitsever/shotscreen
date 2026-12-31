/** Characters that the shell leaves alone; anything else gets quoted. */
const PLAIN = /^[\w@%+=:,./-]+$/;

/** A path for zsh: ~ stays outside the quotes, or the shell would not expand it. */
export function shellPath(input) {
  const path = input.trim().replace(/(.)\/+$/, "$1");
  if (path === "~") return "~";
  const home = path.startsWith("~/");
  const rest = home ? path.slice(2) : path;
  if (!rest) return "";
  const quoted = PLAIN.test(rest) ? rest : `'${rest.replace(/'/g, "'\\''")}'`;
  return home ? `~/${quoted}` : quoted;
}

/** The list command and the command that moves the same files to the Trash. */
export function commands(folder, days) {
  const age = days > 0 ? ` && kMDItemFSCreationDate < $time.today(-${days})` : "";
  const find = (flag) => `mdfind ${flag}-onlyin ${shellPath(folder)} 'kMDItemIsScreenCapture == 1${age}'`;
  return { list: find(""), trash: `${find("-0 ")} | xargs -0 trash -v` };
}
