export interface RelatorioFinanceiroModel {
    id: string;
    titulo: string;
    tipo: string;
    valorTotal: number | null;
    dataEmissao: Date | null;
    responsavel: string;
}