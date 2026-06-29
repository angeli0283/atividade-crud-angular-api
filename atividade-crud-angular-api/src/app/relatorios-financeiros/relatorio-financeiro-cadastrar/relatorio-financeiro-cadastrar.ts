import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {RelatorioFinanceiroModel } from '../../models/relatorio-financeiro.model';
import { Router } from '@angular/router';
import { RelatoriosFinanceirosService } from '../../services/relatorios-financeiros.service';

@Component({
  standalone: true,
  selector: 'app-relatorio-financeiro-cadastrar',
  imports: [FormsModule],
  templateUrl: './relatorio-financeiro-cadastrar.html',
  styleUrl: './relatorio-financeiro-cadastrar.scss',
})
export class RelatorioFinanceiroCadastrar {
  private readonly relatorioFinanceiroService = inject(RelatoriosFinanceirosService);
  private readonly router = inject(Router);

  relatorioFinanceiro = signal<RelatorioFinanceiroModel>({
    id: crypto.randomUUID(),
    titulo: "",
    tipo: "",
    valorTotal: null,
    dataEmissao: null,
    responsavel: "",
  
  })

  salvar(): void {
    this.relatorioFinanceiroService.cadastrar(this.relatorioFinanceiro()).subscribe({
      next: () => {
        alert("Relatorio Financeiro cadstrado com sucesso");
        this.router.navigate(["/relatorios-financeiros"]);
      },
      error: erro => {
        console.error("Erro ao cadastrar o relatorio financeiro: " + erro);
        alert("Erro ao cadastrar o relatorio financeiro");
      }
    })
  }
}
