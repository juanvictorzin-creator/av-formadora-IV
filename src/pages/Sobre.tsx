import { IonCard, IonCardContent, IonCardHeader, IonCardTitle } from "@ionic/react";
import PageShell from "../components/PageShell";

export default function Sobre() {
  return (
    <PageShell title="Sobre">
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Avaliação Prática</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          App Ionic com páginas, componentes, consumo de API REST, CRUD com Firebase, Git e build de produção.
        </IonCardContent>
      </IonCard>
    </PageShell>
  );
}
