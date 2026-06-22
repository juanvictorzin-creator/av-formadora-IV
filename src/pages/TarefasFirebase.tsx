import { IonButton, IonCard, IonCardContent, IonCheckbox, IonInput, IonItem, IonLabel, IonList } from "@ionic/react";
import { addDoc, collection, deleteDoc, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import PageShell from "../components/PageShell";
import { db } from "../firebase";

type Tarefa = { id: string; titulo: string; concluida: boolean };

export default function TarefasFirebase() {
  const [titulo, setTitulo] = useState("");
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  useEffect(() => {
    return onSnapshot(collection(db, "tarefas"), snapshot => {
      setTarefas(snapshot.docs.map(item => ({ id: item.id, ...(item.data() as Omit<Tarefa, "id">) })));
    });
  }, []);

  async function salvar() {
    if (!titulo.trim()) return;
    await addDoc(collection(db, "tarefas"), { titulo, concluida: false });
    setTitulo("");
  }

  async function alterar(tarefa: Tarefa) {
    await updateDoc(doc(db, "tarefas", tarefa.id), { concluida: !tarefa.concluida });
  }

  async function excluir(id: string) {
    await deleteDoc(doc(db, "tarefas", id));
  }

  return (
    <PageShell title="CRUD Firebase">
      <IonCard>
        <IonCardContent>
          <IonItem>
            <IonInput label="Nova tarefa" labelPlacement="stacked" value={titulo} onIonInput={e => setTitulo(e.detail.value ?? "")} />
          </IonItem>
          <IonButton expand="block" onClick={salvar}>Salvar</IonButton>
        </IonCardContent>
      </IonCard>

      <IonList inset>
        {tarefas.map(tarefa => (
          <IonItem key={tarefa.id}>
            <IonCheckbox slot="start" checked={tarefa.concluida} onIonChange={() => alterar(tarefa)} />
            <IonLabel>{tarefa.titulo}</IonLabel>
            <IonButton fill="clear" color="danger" onClick={() => excluir(tarefa.id)}>Excluir</IonButton>
          </IonItem>
        ))}
      </IonList>
    </PageShell>
  );
}
