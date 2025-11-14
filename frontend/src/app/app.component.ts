import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrearPedidoComponent } from './components/crear-pedido.component';
import { ListaPedidosComponent } from './components/lista-pedidos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CrearPedidoComponent, ListaPedidosComponent],
  template: `
    <div class="container">
      <header>
        <h1>Sistema de Asignación de Vehículos</h1>
        <p>Gestión de pedidos y asignación automática de vehículos de reparto</p>
        <div class="student-info">
          <p><strong>Nombre:</strong> Oscar Armando Tot Caal</p>
          <p><strong>Carnet:</strong> 1690-21-14978</p>
        </div>
      </header>

      <main>
        <section class="crear-pedido-section">
          <app-crear-pedido></app-crear-pedido>
        </section>

        <section class="lista-pedidos-section">
          <app-lista-pedidos></app-lista-pedidos>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Sistema de Asignación de Vehículos</p>
        <p>Oscar Armando Tot Caal - Carnet: 1690-21-14978</p>
      </footer>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    header {
      text-align: center;
      margin-bottom: 30px;
      padding: 20px;
      background-color: #007bff;
      color: white;
      border-radius: 8px;
    }

    header h1 {
      margin: 0 0 10px 0;
      font-size: 2.5em;
    }

    header p {
      margin: 0;
      font-size: 1.1em;
      opacity: 0.9;
    }

    main {
      display: grid;
      gap: 20px;
    }

    .crear-pedido-section,
    .lista-pedidos-section {
      background-color: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }

      footer {
        text-align: center;
        margin-top: 40px;
        padding: 20px;
        color: #6c757d;
        border-top: 1px solid #e9ecef;
      }

      .student-info {
        margin-top: 15px;
        font-size: 0.95em;
        opacity: 0.9;
      }

      .student-info p {
        margin: 5px 0;
      }    @media (min-width: 768px) {
      main {
        grid-template-columns: 1fr 2fr;
      }
    }
  `]
})
export class AppComponent {
  title = 'Sistema de Asignación de Vehículos';
}