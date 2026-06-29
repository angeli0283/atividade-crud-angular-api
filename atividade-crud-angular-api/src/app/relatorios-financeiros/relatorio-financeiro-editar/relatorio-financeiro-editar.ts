import { Component, inject , signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {RelatorioFinanceiroModel } from '../../models/relatorio-financeiro.model';
import { RelatoriosFinanceirosService } from '../../services/relatorios-financeiros.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  standalone: true,
  selector: 'app-relatorio-financeiro-editar',
  imports: [FormsModule],
  templateUrl: './relatorio-financeiro-editar.html',
  styleUrl: './relatorio-financeiro-editar.scss',
})
export class RelatorioFinanceiroEditar {

    relatorioFinanceiro = signal<RelatorioFinanceiroModel>({
    id: "",
    titulo: "",
    tipo: "",
    valorTotal: null,
    dataEmissao: null,
    responsavel: "",
  
  })

  relatorioService = inject(RelatoriosFinanceirosService);

  constructor(private activeRoute: ActivatedRoute, private router: Router) {
    const idParaEditar = activeRoute.snapshot.paramMap.get("id");

    if(idParaEditar === null){
      alert("Não encontrado o id do relatorio na rota");
      this.router.navigate(["/relatoriosFinanceiros"]);
      return
    }

    this.relatorioFinanceiro.update(relatorioFinanceiro => ({
      ...relatorioFinanceiro,
      id: idParaEditar
    }));
    this.consultarRelatorio();
  }

  consultarRelatorio(): void{
    this.relatorioService.obterPorId(this.relatorioFinanceiro().id).subscribe({
      next: relatorioFinanceiro => {
        this.relatorioFinanceiro.update(() => ({
          id: relatorioFinanceiro.id,
          titulo: relatorioFinanceiro.titulo,
          tipo: relatorioFinanceiro.tipo,
          valorTotal: relatorioFinanceiro.valorTotal,
          dataEmissao: relatorioFinanceiro.dataEmissao,
          responsavel: relatorioFinanceiro.responsavel
        }))
      },
      error: erro => {
        console.error("Não foi possivel consultar a tarefa: ",erro);
        alert("Não foi possivel consultar a tarefa");
      }
    })
  }
  salvar(): void {
    this.relatorioService.editar(this.relatorioFinanceiro().id, this.relatorioFinanceiro()).subscribe({
      next: () => {
        alert("Relatorio alterado com sucesso");
        this.router.navigate(["/relatorios-financeiros"]);
      },
      error: erro => {
        console.error("Não foi possível alterar o relatorio", erro)
        alert("Erro ao alterar o relatorio");
      }
    });
  }
}
