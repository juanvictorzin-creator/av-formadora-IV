import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route } from "react-router-dom";
import { cloudOutline, informationCircleOutline, listOutline } from "ionicons/icons";
import TarefasFirebase from "./pages/TarefasFirebase";
import UsuariosApi from "./pages/UsuariosApi";
import Sobre from "./pages/Sobre";

import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "./theme/variables.css";

setupIonicReact();

export default function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/firebase" component={TarefasFirebase} />
            <Route exact path="/api" component={UsuariosApi} />
            <Route exact path="/sobre" component={Sobre} />
            <Route exact path="/"><Redirect to="/firebase" /></Route>
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="firebase" href="/firebase"><IonIcon icon={listOutline} /><IonLabel>Firebase</IonLabel></IonTabButton>
            <IonTabButton tab="api" href="/api"><IonIcon icon={cloudOutline} /><IonLabel>API REST</IonLabel></IonTabButton>
            <IonTabButton tab="sobre" href="/sobre"><IonIcon icon={informationCircleOutline} /><IonLabel>Sobre</IonLabel></IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
}
