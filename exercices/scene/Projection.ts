import {
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  TextureLoader,
} from "three";

const TEXTURES = [
  "./textures/scene-1.jpg",
  "./textures/scene-2.jpg",
  "./textures/scene-3.jpg",
  "./textures/scene-4.jpg",
];

export class Projection {
  mesh: Mesh;
  private currentIndex = 0;
  private loader = new TextureLoader();

  constructor(gui?: dat.GUI) {
    const height = 2;
    const geometry = new PlaneGeometry(3, height);
    const material = new MeshBasicMaterial();
    this.mesh = new Mesh(geometry, material);
    this.mesh.position.y = height / 2;
    this.mesh.position.z = -2;

    this.loadTexture(TEXTURES[0]);
  }

  private loadTexture(path: string) {
    const texture = this.loader.load(path);
    (this.mesh.material as MeshBasicMaterial).map = texture;
    (this.mesh.material as MeshBasicMaterial).needsUpdate = true;
  }

  nextTexture() {
    this.currentIndex = (this.currentIndex + 1) % TEXTURES.length;
    this.loadTexture(TEXTURES[this.currentIndex]);
  }
}