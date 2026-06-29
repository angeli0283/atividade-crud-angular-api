import { Component , inject, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import {RelatorioFinanceiroModel } from '../../models/relatorio-financeiro.model';
import { RelatoriosFinanceirosService } from '../../services/relatorios-financeiros.service';

@Component({
  standalone: true,
  selector: 'app-relatorio-financeiro-listar',
  imports: [RouterLink],
  templateUrl: './relatorio-financeiro-listar.html',
  styleUrl: './relatorio-financeiro-listar.scss',
})
export class RelatorioFinanceiroListar {
  private readonly relatorioFinanceiroService = inject(RelatoriosFinanceirosService);

  relatoriosFinanceiros = signal<RelatorioFinanceiroModel[]>([]);

  ngOnInit() {
    this.carregarRelatoriosFinanceiros();
  }

  carregarRelatoriosFinanceiros(): void {
    this.relatorioFinanceiroService.listar().subscribe({
      next: relatoriosFinanceiros => {
        const relatoriosOrdenados = relatoriosFinanceiros.sort((x, y) => x.titulo.localeCompare(y.titulo));
        this.relatoriosFinanceiros.set(relatoriosOrdenados);
      },
      error: erro => {
        console.error("Erro ao carregar relatorios:",erro);
        alert("Não foi possivel carregar os relatorios")
      }
    })
  }

  apagar(id: string): void {
    this.relatorioFinanceiroService.apagar(id).subscribe({
      next: () => {
        alert("Relatorio apagado com sucesso");
        this.carregarRelatoriosFinanceiros();
      },
      error: erro => {
        console.error("Erro ao tentar apagar o relatorio: ", erro);
        alert("Não foi apagar o relatorio");
      }
    })
  }
}
