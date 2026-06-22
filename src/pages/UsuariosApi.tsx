import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from "@ionic/react";
import { useEffect, useState } from "react";
import PageShell from "../components/PageShell";

type Usuario = { id: number; name: string; email: string };

export default function UsuariosApi() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  async function carregar() {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/users");
    setUsuarios(await resposta.json());
  }

  useEffect(() => { carregar(); }, []);

  return (
    <PageShell title="API REST">
      <IonButton expand="block" onClick={carregar}>Atualizar API</IonButton>
      {usuarios.map(usuario => (
        <IonCard key={usuario.id}>
          <IonCardHeader>
            <IonCardTitle>{usuario.name}</IonCardTitle>
            <IonCardSubtitle>{usuario.email}</IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent>Dados carregados de uma API REST.</IonCardContent>
        </IonCard>
      ))}
    </PageShell>
  );
}
