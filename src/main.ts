import { Plugin } from "obsidian";

export default class ProjectsBoardPlugin extends Plugin {
  async onload() {
    console.log("Projects Board plugin loaded");
  }

  onunload() {
    console.log("Projects Board plugin unloaded");
  }
}
