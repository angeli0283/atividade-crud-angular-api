import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import {RelatorioFinanceiroModel } from '../models/relatorio-financeiro.model';

@Injectable({
  providedIn: 'root',
})


export class RelatoriosFinanceirosService {
 
  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.apiUrl}/api/v1/trabalho/relatorios-financeiros`;

  cadastrar(relatorioFinanceiro: RelatorioFinanceiroModel): Observable<RelatorioFinanceiroModel> {
    const url = this.baseUrl;

    return this.http.post<RelatorioFinanceiroModel>(url, relatorioFinanceiro);
  }

  listar(): Observable<RelatorioFinanceiroModel[]> {
    const url = this.baseUrl;
    return this.http.get<RelatorioFinanceiroModel[]>(url);
  }

  apagar(id: string): Observable<void>{
    const url = `${this.baseUrl}/${id}`
    return this.http.delete<void>(url);
  }

  obterPorId(id: string): Observable<RelatorioFinanceiroModel>{
    const url = `${this.baseUrl}/${id}`;
    return this.http.get<RelatorioFinanceiroModel>(url);
  }

  editar(id: string, relatorioFinanceiro: RelatorioFinanceiroModel): Observable<void>{
    const url = `${this.baseUrl}/${id}`;
    return this.http.put<void>(url, relatorioFinanceiro);
  }
}
