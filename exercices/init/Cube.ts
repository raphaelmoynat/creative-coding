import {BoxGeometry, IcosahedronGeometry, MathUtils, Mesh, MeshNormalMaterial, SphereGeometry, Triangle} from "three";
import * as dat from "dat.gui";

export class Cube {
  mesh: Mesh;

  constructor(gui?: dat.GUI) {
    const geometry = new IcosahedronGeometry(1)
    const material = new MeshNormalMaterial();
    this.mesh = new Mesh(geometry, material);
    this.mesh.rotation.y = MathUtils.degToRad(45);
    this.mesh.scale.set(0.3, 0.3, 0.3);

    if (gui) {
      gui.add(this.mesh.position, "x").min(-5).max(5).step(0.1);
      gui.add(this.mesh.position, "y").min(-5).max(5).step(0.1);
      gui.add(this.mesh.position, "z").min(-5).max(5).step(0.1);
    }
  }
}
