// Usage:
//   npm i -D @gltf-transform/core @gltf-transform/extensions
//   node scripts/remove-cubes.mjs [input.glb] [output.glb] [extraMeshName ...]
//
// Default: removes every mesh whose name contains "cube" (case-insensitive).

import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";

const [, , inputFile = "public/models/character.glb", outputFile = "public/models/character-clean.glb", ...extraNames] =
  process.argv;

async function removeCubes() {
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
  const document = await io.read(inputFile);
  const root = document.getRoot();

  const cubesToRemove = root
    .listMeshes()
    .filter((mesh) => /cube/i.test(mesh.getName()) || extraNames.includes(mesh.getName()));

  console.log(`Found ${cubesToRemove.length} cube meshes.`);

  let removedCount = 0;

  // Detach unwanted cube meshes from their nodes.
  for (const node of root.listNodes()) {
    const mesh = node.getMesh();

    if (mesh && cubesToRemove.includes(mesh)) {
      console.log(`Detaching: ${mesh.getName()}`);
      node.setMesh(null);
    }
  }

  // Dispose the actual mesh resources from the GLB.
  for (const mesh of [...root.listMeshes()]) {
    if (cubesToRemove.includes(mesh)) {
      console.log(`Deleting mesh: ${mesh.getName()}`);
      mesh.dispose();
      removedCount++;
    }
  }

  await io.write(outputFile, document);

  console.log(`\nDeleted ${removedCount} cube meshes.`);
  console.log(`Saved: ${outputFile}`);
}

removeCubes().catch((error) => {
  console.error("Cleanup failed:", error);
  process.exit(1);
});