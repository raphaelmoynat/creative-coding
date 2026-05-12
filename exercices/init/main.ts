import "@/style.css";
import "./style.css";
import {
  AmbientLight,
  AxesHelper,
  CameraHelper,
  DirectionalLight,
  DirectionalLightHelper,
  GridHelper, MathUtils,
  PCFShadowMap,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { Cube } from "./Cube";
import * as dat from "dat.gui";
import { Ground } from "./Ground";

class App {
  canvas: HTMLCanvasElement;
  renderer!: WebGLRenderer;
  camera!: PerspectiveCamera;
  scene!: Scene;
  cube!: Cube;
  ground!: Ground;
  gui!: dat.GUI;

  constructor(canvas: HTMLCanvasElement) {
    this.animate = this.animate.bind(this);
    this.canvas = canvas;
    this.initRenderer();
    this.initCamera();
    this.initScene();
    if (import.meta.env.VITE_ENVIRONMENT == "development") {
      this.initHelpers();
      this.initGUI();
    }
    this.initLights();
    this.initObjects();
    this.animate();
  }

  initRenderer() {
    this.renderer = new WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      // alpha: true,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
  }

  initCamera() {
    this.camera = new PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      200,
    );
    this.camera.position.set(0, 2, 7);
  }

  initScene() {
    this.scene = new Scene();
  }

  initHelpers() {
    const cameraHelper = new CameraHelper(this.camera);
    //this.scene.add(cameraHelper);
    const gridHelper = new GridHelper(10, 10);
    //this.scene.add(gridHelper);
    const axesHelper = new AxesHelper(3);
    //this.scene.add(axesHelper);
  }

  initLights() {
    console.log("initLights");
    const ambient = new AmbientLight(0xffffff, 1);
    this.scene.add(ambient);

    const dirLight = new DirectionalLight(0xffffff, 3);
    dirLight.position.set(5, 5, 5);
    dirLight.castShadow = true;
    this.scene.add(dirLight);
    const helper = new DirectionalLightHelper(dirLight, 5);
    this.scene.add(helper);
  }

  initObjects() {
    const cube1 = new Cube(this.gui);
    cube1.mesh.position.set(0, 0.25, 0);
    this.scene.add(cube1.mesh);

    const cube2 = new Cube(this.gui);
    cube2.mesh.position.set(2, 0.25, -2);
    this.scene.add(cube2.mesh);

    const cube3 = new Cube(this.gui);
    cube3.mesh.position.set(-3, 0.25, 1);
    this.scene.add(cube3.mesh);

    this.ground = new Ground(this.gui, 0xff0000, 7, 3);
    this.ground.mesh.position.set(0, 2, -4);
    this.scene.add(this.ground.mesh);

    const floor = new Ground(this.gui, 0x000000, 20, 20);
    floor.mesh.rotation.x = MathUtils.degToRad(-90);
    floor.mesh.position.set(0, 0, 0);
    this.scene.add(floor.mesh);
  }

  initGUI() {
    this.gui = new dat.GUI();
  }

  animate() {

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.animate);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  console.log("loaded");
  const canvas = document.querySelector("canvas") as HTMLCanvasElement;
  new App(canvas);
});
