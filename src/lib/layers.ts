// Arquitetura. O mesmo teste de direção de imports pode proteger bibliotecas Angular.
// Nesta amostra cada camada tem uma ordem e usamos apenas imports entre camadas diferentes.
export const layers = ["shared", "entities", "features", "widgets", "pages", "app"] as const;
export function allowsImport(from: string, target: string) {
  return layers.indexOf(target as typeof layers[number]) < layers.indexOf(from as typeof layers[number]);
}

