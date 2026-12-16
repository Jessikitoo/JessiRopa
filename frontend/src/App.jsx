
import Header from './components/Header';
import Inicio from './pages/Inicio';
import SobreNosotros from './pages/Sobre Nosotros';
import MisionVision from './pages/Mision y Vision';
import Servicios from './pages/Servicios';
import Clientes from './pages/Clientes';
import Galeria from './pages/Galeria';
import CasosdeExito from './pages/Casos de Exito';
import Formulario from './pages/Formulario';
import Ventas from './pages/Ventas';
import Productos from './pages/Productos';

import './index.css';

function App() {
  return (
    <div>
      <Header />

      <main>
        <Inicio />
        <SobreNosotros />
        <MisionVision />
        <Servicios />
        <Clientes />
        <Galeria />
        <CasosdeExito />



        {/* SECCIÓN DE ADMINISTRACIÓN */}
        <section id="administracion">
          <Productos />
          <Ventas />
          <Formulario />
        </section>

      </main>
    </div>
  );
}

export default App;
