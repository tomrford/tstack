import { $, YAML } from "bun";
import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.chdir(join(import.meta.dir, ".."));
const inputs = ["plugin.json", "skills", "assets", "LICENSE", "provenance"];
const changes = await $`git status --porcelain --untracked-files=all -- ${inputs} .claude-plugin`.text();
assert(!changes, "Commit plugin changes before packaging:\n" + changes);

const plugin = await Bun.file("plugin.json").json();
const claude = await Bun.file(".claude-plugin/plugin.json").json();
const marketplace = await Bun.file(".claude-plugin/marketplace.json").json();
assert.equal(plugin.name, "tstack");
assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
assert.equal(claude.name, plugin.name);
assert.equal(claude.version, plugin.version);
assert.equal(marketplace.name, plugin.name);
assert.equal(marketplace.plugins[0].name, plugin.name);
assert.equal(marketplace.plugins[0].source, "./");

const files = (await $`git ls-tree -r --name-only HEAD -- ${inputs}`.text()).trim().split("\n");
const ui = plugin.extensions["com.openai"].interface;
for (const icon of [ui.logo, ui.composerIcon]) {
  assert(files.includes(icon.replace(/^\.\//, "")), "Missing icon " + icon);
}

const skills = await readdir("skills", { withFileTypes: true });
let count = 0;
for (const dir of skills.filter(d => d.isDirectory())) {
  const base = "skills/" + dir.name;
  const skill = base + "/SKILL.md";
  const metadata = base + "/agents/openai.yaml";
  assert(files.includes(skill) && files.includes(metadata), "Incomplete skill " + base);
  const text = await readFile(skill, "utf8");
  const header = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert(header, "Missing frontmatter in " + skill);
  const { name, description } = YAML.parse(header[1]);
  assert.equal(name, dir.name);
  assert(description?.trim(), "Missing description in " + skill);
  const { interface: info, policy } = YAML.parse(await readFile(metadata, "utf8"));
  assert(info?.display_name?.trim() && info.short_description?.trim(), metadata);
  if (policy?.allow_implicit_invocation !== undefined) {
    assert.equal(typeof policy.allow_implicit_invocation, "boolean", metadata);
  }
  count++;
}
assert(count > 0, "No skills found");

const dir = await mkdtemp(join(tmpdir(), "tstack-"));
const archive = join(dir, "tstack-" + plugin.version + ".zip");
await $`git archive --format=zip --output=${archive} HEAD -- ${inputs}`;
console.log(`Packaged ${count} skills from ${(await $`git rev-parse --short HEAD`.text()).trim()}\n${archive}`);
