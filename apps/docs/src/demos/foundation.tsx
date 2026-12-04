import { BasisProvider, Card, FileUpload, Ground, Text } from "@basis-ui/react";

export function Squared() {
  return (
    <Ground style={{ padding: 48 }}>
      <Card label="On the ground">
        <Text>A card keeps its own plain ground.</Text>
      </Card>
    </Ground>
  );
}

export function Plain() {
  return (
    <Ground pattern="plain" style={{ padding: 48 }}>
      <Text tone="quiet">The paper alone, for reading and for sheets.</Text>
    </Ground>
  );
}

export function Labels() {
  return (
    <BasisProvider
      labels={{
        close: "Fechar",
        remove: (item) => `Remover ${item}`,
        uploading: (name, percent) => `A enviar ${name}, ${percent}%`,
        uploaded: (name) => `${name} enviado`,
        failed: (name) => `Não foi possível enviar ${name}`,
      }}
    >
      <FileUpload
        files={[{ id: "1", name: "ensaio.pdf", bytes: 420000, state: "uploading", progress: 0.6 }]}
        onFiles={() => {}}
        onRemove={() => {}}
        browse="escolha ficheiros"
      >
        Largue aqui o seu trabalho, ou
      </FileUpload>
    </BasisProvider>
  );
}
