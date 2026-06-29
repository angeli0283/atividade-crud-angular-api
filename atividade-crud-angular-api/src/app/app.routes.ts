import { Routes } from '@angular/router';
import { RelatorioFinanceiroCadastrar } from './relatorios-financeiros/relatorio-financeiro-cadastrar/relatorio-financeiro-cadastrar';
import { RelatorioFinanceiroListar } from './relatorios-financeiros/relatorio-financeiro-listar/relatorio-financeiro-listar';
import { RelatorioFinanceiroEditar} from './relatorios-financeiros/relatorio-financeiro-editar/relatorio-financeiro-editar';



export const routes: Routes = [
    { path: "", redirectTo: "relatorios-financeiros", pathMatch: "full" },
    { path: "relatorios-financeiros/cadastrar", component: RelatorioFinanceiroCadastrar },
    { path: "relatorios-financeiros", component: RelatorioFinanceiroListar },
    { path: "relatorios-financeiros/editar/:id", component: RelatorioFinanceiroEditar }
];

