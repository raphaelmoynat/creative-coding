import {MathUtils, Mesh, MeshStandardMaterial, PlaneGeometry} from "three";

export class Ground {
  mesh: Mesh;
  gui!: dat.GUI;
  material!: MeshStandardMaterial;

  constructor(gui?: dat.GUI, color: number = 0xff0000, width: number = 7, height: number = 3) {
    const geometry = new PlaneGeometry(width, height);
    this.material = new MeshStandardMaterial({
      color
    });
    this.mesh = new Mesh(geometry, this.material);
    this.mesh.position.set(0, 2, -4);
    this.mesh.receiveShadow = true;

    if (import.meta.env.VITE_ENVIRONMENT == "development" && gui) {
      this.gui = gui;
      this.initGUI();
    }
  }

  initGUI() {
    // this.gui.add(this.mesh.sca, "y").min(0).max(5).step(1);
  }
}
