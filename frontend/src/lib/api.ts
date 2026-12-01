export type StatusEstoque = "ok" | "baixo" | "esgotado";
export type TipoMov = "entrada" | "retirada" | "ajuste";

export interface Produto {
  id: number;
  nome: string;
  categoria: string | null;
  descricao: string | null;
  unidade: string;
  quantidade: number;
  estoque_minimo: number;
  localizacao: string | null;
  monitorar_preco: boolean;
  arquivado: boolean;
  status: StatusEstoque;
  criado_em: string;
  atualizado_em: string;
  fornecedor_preferido: string | null;
  menor_preco: number | null;
  foto_url: string | null;
  link_compra: string | null;
  loja_compra: string | null;
  /** Motivo, se algum link do Mercado Livre falhou na última coleta de preço */
  problema_ml: string | null;
}

export interface Vinculo {
  id: number;
  fornecedor_id: number;
  fornecedor_nome: string;
  url: string | null;
  /** Preço do link inteiro (o anúncio pode ser uma caixa) */
  preco: number | null;
  /** Quantas unidades vêm nesse link (ex.: caixa com 10) */
  unidades_por_compra: number;
  preco_unitario: number | null;
  preferido: boolean;
  /** Link de anúncio do Mercado Livre: o preço é atualizado todo dia */
  monitorado: boolean;
  preco_atualizado_em: string | null;
  frete_gratis: boolean | null;
  situacao_anuncio: string | null;
  erro_coleta: string | null;
}

export type VinculoForm = Pick<Vinculo, "fornecedor_id" | "url" | "preco" | "unidades_por_compra" | "preferido">;

export interface ProdutoDetalhe extends Produto {
  fornecedores: Vinculo[];
}

export interface ProdutoForm {
  nome: string;
  categoria: string | null;
  descricao: string | null;
  unidade: string;
  estoque_minimo: number;
  localizacao: string | null;
  monitorar_preco: boolean;
  quantidade_inicial?: number;
  pessoa_id?: number | null;
}

export type SituacaoFornecedor = "utilizado" | "avaliacao" | "nao_homologado";

export interface Fornecedor {
  id: number;
  nome: string;
  site: string | null;
  contato: string | null;
  localizacao: string | null;
  observacoes: string | null;
  produto_fornecido: string | null;
  prazo_producao: string | null;
  situacao: SituacaoFornecedor;
  responsavel_id: number | null;
  responsavel_nome: string | null;
  proprios_ids: number[];
  proprios_nomes: string[];
  proprios_sugeridos: { id: number; nome: string }[];
  produtos_vinculados: string[];
  criado_em: string;
  atualizado_em: string | null;
  total_produtos: number;
}

export type FornecedorForm = Pick<
  Fornecedor,
  | "nome"
  | "site"
  | "contato"
  | "localizacao"
  | "observacoes"
  | "produto_fornecido"
  | "prazo_producao"
  | "situacao"
  | "responsavel_id"
  | "proprios_ids"
>;

export type Papel = "admin" | "membro";

export interface Pessoa {
  id: number;
  nome: string;
  setor: string | null;
  ativo: boolean;
  usuario: string | null;
  papel: Papel | null;
  tem_acesso: boolean;
}

export type PessoaForm = Pick<Pessoa, "nome" | "setor" | "ativo">;

export interface Usuario {
  id: number;
  nome: string;
  usuario: string;
  papel: Papel;
  setor: string | null;
}

export interface Movimentacao {
  id: number;
  produto_id: number;
  produto_nome: string;
  produto_unidade: string;
  pessoa_id: number | null;
  pessoa_nome: string | null;
  registrado_por_nome: string | null;
  projeto_id: number | null;
  projeto_nome: string | null;
  cidade: Cidade | null;
  tipo: TipoMov;
  quantidade: number;
  saldo_apos: number;
  motivo: string | null;
  criado_em: string;
  estorno_de_id: number | null;
  estornada: boolean;
  registrado_por_id: number | null;
}

export interface MovimentacaoForm {
  produto_id: number;
  tipo: TipoMov;
  quantidade: number;
  pessoa_id: number | null;
  motivo: string | null;
  projeto_id?: number | null;
  cidade?: Cidade | null;
}

export interface Dashboard {
  total_produtos: number;
  total_categorias: number;
  itens_com_preco: number;
  abaixo_minimo: number;
  esgotados: number;
  retiradas_7d: number;
  valor_estimado: number;
  alertas: Produto[];
  serie_14d: { dia: string; entradas: number; retiradas: number }[];
  mais_retirados: { produto_id: number; nome: string; categoria: string | null; retiradas: number; quantidade: number; unidade: string }[];
  ultimas: Movimentacao[];
}

export interface OpcaoCompra {
  fornecedor_id: number;
  fornecedor_nome: string;
  fornecedor_localizacao: string | null;
  /** Preço do link inteiro */
  preco: number | null;
  unidades_por_compra: number;
  preco_unitario: number | null;
  url: string | null;
  preferido: boolean;
}

export interface CompraManual {
  id: number;
  quantidade: number;
  motivo: string | null;
  criado_por_nome: string | null;
  atualizado_em: string;
}

export interface ItemCompra {
  produto: Produto;
  /** reposição automática (se estiver no mínimo) + quantidade adicionada à mão */
  sugestao: number;
  meta: number;
  /** está na lista por estar esgotado/no mínimo */
  automatico: boolean;
  /** alguém adicionou à mão (ex.: projeto novo) */
  manual: CompraManual | null;
  opcoes: OpcaoCompra[];
  fornecedor_sugerido_id: number | null;
}

export type StatusUnidade = "em_producao" | "pronto" | "em_campo" | "manutencao" | "desativado";

export interface ComponenteProprio {
  produto_id: number;
  produto_nome: string;
  produto_categoria: string | null;
  produto_unidade: string;
  produto_foto_url: string | null;
  produto_arquivado: boolean;
  quantidade: number;
  em_estoque: number; // só da peça principal
  alternativas: AlternativaComponente[];
  em_estoque_total: number; // principal + alternativas (é o que conta no "dá para")
  da_para: number;
  falta_para_mais_um: number;
}

export interface AlternativaComponente {
  produto_id: number;
  produto_nome: string;
  produto_unidade: string;
  em_estoque: number;
  arquivado: boolean;
}

export interface Proprio {
  id: number;
  nome: string;
  prefixo: string;
  tipo: string | null;
  descricao: string | null;
  arquivado: boolean;
  capacidade: number | null;
  gargalo: string | null;
  por_status: Record<StatusUnidade, number>;
  total_unidades: number;
  criado_em: string;
}

export interface ProprioDetalhe extends Proprio {
  componentes: ComponenteProprio[];
}

export interface ProprioForm {
  nome: string;
  prefixo: string;
  tipo: string | null;
  descricao: string | null;
  componentes: { produto_id: number; quantidade: number; alternativas: number[] }[];
}

/* ---------- Mapa ---------- */
export interface PontoMapa {
  /** Prefixo do produto próprio ("OLIE") ou "P<id>" do produto do estoque */
  chave: string;
  nome: string;
  proprio: boolean;
  lat: number;
  lng: number;
  lugar: string | null;
  total: number;
  itens: ItemNoMapa[];
}

/** Uma unidade ou um envio dentro de um alfinete */
export interface ItemNoMapa {
  id: number;
  tipo: "unidade" | "envio";
  /** O local vem da cidade dele ou do projeto */
  origem: "cidade" | "projeto";
  texto: string;
  detalhe: string | null;
  projeto_id: number | null;
  projeto: string | null;
  cidade: Cidade | null;
}

export interface MapaDados {
  pontos: PontoMapa[];
  /** Coisas num projeto sem local e sem cidade própria */
  sem_local: { projeto_id: number | null; projeto_nome: string | null; chave: string; nome: string; proprio: boolean; total: number }[];
  /** Coisas fora do Brasil (sem alfinete), por lugar e tipo */
  fora: { chave: string; nome: string; proprio: boolean; lugar: string; total: number; itens: ItemNoMapa[] }[];
}

/** Envio (retirada) de um produto do estoque, para a aba Localização */
export interface Envio {
  id: number;
  criado_em: string;
  quantidade: number;
  pessoa_nome: string | null;
  projeto_id: number | null;
  projeto_nome: string | null;
  cidade: Cidade | null;
  /** Onde aparece no mapa: a cidade própria ou o local do projeto */
  lugar: string | null;
  no_mapa: boolean;
  fora_do_brasil: boolean;
}

/** Cidade escolhida na busca, já com as coordenadas (para o mapa). Sem coordenadas = fora do Brasil ("Portugal, Lisboa") */
export interface Cidade {
  nome: string;
  lat: number | null;
  lng: number | null;
}

export const foraDoBrasil = (c: Cidade | null | undefined) => !!c && (c.lat == null || c.lng == null);

export interface Unidade {
  id: number;
  proprio_id: number;
  proprio_nome: string;
  numero_serie: string;
  status: StatusUnidade;
  projeto_id: number | null;
  /** Exatamente o nome da pasta no OneDrive, ex.: "21.40 - TM ENGENHARIA" */
  projeto_nome: string | null;
  /** Cidade própria (mapa); vazia = usa o local do projeto */
  cidade: Cidade | null;
  /** Texto livre de antes dos projetos (só nas unidades antigas) */
  local: string | null;
  observacao: string | null;
  montagem_id: number | null;
  criado_em: string;
  atualizado_em: string;
}

export interface EventoUnidade {
  id: number;
  status: StatusUnidade;
  projeto_nome: string | null;
  local: string | null;
  observacao: string | null;
  registrado_por_nome: string | null;
  criado_em: string;
}

export interface ExecucaoColeta {
  id: number;
  automatica: boolean;
  inicio: string;
  fim: string | null;
  anuncios: number;
  atualizados: number;
  falhas: number;
  mensagem: string | null;
}

export interface StatusML {
  configurado: boolean;
  conectado: boolean;
  /** false quando a aplicação não tem "acesso offline": a conexão cai quando o token expira */
  renovacao_automatica: boolean;
  expira_em: string | null;
  nickname: string | null;
  conectado_em: string | null;
  redirect_uri: string | null;
  horario: string;
  proxima_execucao: string | null;
  ultima: ExecucaoColeta | null;
  anuncios_monitorados: number;
  reconectar_ate: string | null;
  coleta_ligada: boolean;
}

export interface Projeto {
  id: number;
  /** Exatamente o nome da pasta no OneDrive, ex.: "21.40 - TM ENGENHARIA" */
  nome: string;
  url: string | null;
  /** false = a pasta saiu do OneDrive; não aparece mais para escolher */
  no_onedrive: boolean;
  /** Onde fica, para o mapa (definido à mão) */
  lat: number | null;
  lng: number | null;
  local_nome: string | null;
  unidades: { id: number; numero_serie: string; proprio_id: number; proprio_nome: string; proprio_prefixo: string; status: StatusUnidade }[];
  /** Produtos do estoque mandados por retirada (somados) */
  itens: { produto_id: number; produto_nome: string; unidade: string; quantidade: number }[];
}

export interface OrigemProjetos {
  conectado: boolean;
  pasta_definida: boolean;
  pasta_nome: string | null;
  pasta_url: string | null;
  lidos_em: string | null;
  erro: string | null;
}

export interface LeituraProjetos {
  total: number;
  novos: number;
  renomeados: number;
  sumiram: number;
}

export interface StatusOneDrive {
  configurado: boolean;
  conectado: boolean;
  conta: string | null;
  nome_conta: string | null;
  conectado_em: string | null;
  /** Login por código em andamento (microsoft.com/devicelogin) */
  login_pendente: { codigo: string; link: string; expira_em: string } | null;
  destino_definido: boolean;
  pasta_nome: string | null;
  pasta_url: string | null;
  arquivo_nome: string | null;
  arquivo_url: string | null;
  ultimo_envio: string | null;
  ultima_tentativa: string | null;
  erro: string | null;
  intervalo_segundos: number;
}

export interface PontoPreco {
  vinculo_id: number;
  fornecedor_nome: string;
  preco: number;
  frete_gratis: boolean | null;
  situacao: string | null;
  titulo: string | null;
  coletado_em: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

let aoNaoAutenticado: (() => void) | undefined;
/** Chamado quando a sessão expira no meio do uso, para voltar à tela de login. */
export const definirAoNaoAutenticado = (fn: () => void) => {
  aoNaoAutenticado = fn;
};

/* ---------- Evolução dos produtos próprios ---------- */
export type OrigemMelhoria = "montagem" | "campo" | "manutencao" | "custo" | "outro";
export type AreaMelhoria = "estrutura" | "eletrica" | "cabos" | "software" | "fornecedor" | "outro";
export type StatusMelhoria = "ideia" | "teste" | "aplicada" | "descartada";

export interface MelhoriaForm {
  titulo: string;
  descricao: string | null;
  origem: OrigemMelhoria;
  area: AreaMelhoria;
}

export interface Melhoria extends MelhoriaForm {
  id: number;
  proprio_id: number;
  status: StatusMelhoria;
  versao_id: number | null;
  versao_nome: string | null;
  decisao: string | null;
  autor_id: number | null;
  autor_nome: string | null;
  criado_em: string;
  atualizado_em: string;
}

export interface VersaoForm {
  nome: string;
  data: string | null;
  resumo: string | null;
}

export interface Versao extends VersaoForm {
  id: number;
  proprio_id: number;
  criado_por_nome: string | null;
  criado_em: string;
  melhorias: Melhoria[];
}

export interface EvolucaoResumo {
  proprio_id: number;
  nome: string;
  prefixo: string;
  tipo: string | null;
  versao_atual: string | null;
  total_versoes: number;
  abertas: number;
  aplicadas: number;
  ultima_atividade: string | null;
}

export interface EvolucaoDetalhe extends EvolucaoResumo {
  versoes: Versao[];
  melhorias: Melhoria[];
}

async function http<T>(method: string, path: string, body?: unknown): Promise<T> {
  const binario = body instanceof Blob;
  const resp = await fetch(path, {
    method,
    headers: body !== undefined ? { "Content-Type": binario ? body.type : "application/json" } : undefined,
    body: body === undefined ? undefined : binario ? body : JSON.stringify(body),
  });
  if (!resp.ok) {
    let msg = `Erro ${resp.status}`;
    try {
      const data = await resp.json();
      if (typeof data.detail === "string") msg = data.detail;
      else if (Array.isArray(data.detail)) msg = data.detail.map((d: { msg: string }) => d.msg).join("; ");
    } catch {
      /* resposta sem JSON */
    }
    if (resp.status === 401 && !path.startsWith("/api/auth/")) aoNaoAutenticado?.();
    throw new ApiError(msg, resp.status);
  }
  return resp.status === 204 ? (undefined as T) : resp.json();
}

function qs(params: Record<string, string | number | boolean | null | undefined>) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "") p.set(k, String(v));
  const s = p.toString();
  return s ? `?${s}` : "";
}

export const api = {
  estadoAuth: () => http<{ configurado: boolean }>("GET", "/api/auth/estado"),
  eu: () => http<Usuario>("GET", "/api/auth/eu"),
  login: (usuario: string, senha: string) => http<Usuario>("POST", "/api/auth/login", { usuario, senha }),
  configurar: (d: { nome: string; usuario: string; senha: string }) => http<Usuario>("POST", "/api/auth/configurar", d),
  logout: () => http<void>("POST", "/api/auth/logout"),
  trocarSenha: (atual: string, nova: string) => http<void>("POST", "/api/auth/senha", { atual, nova }),

  dashboard: () => http<Dashboard>("GET", "/api/dashboard"),

  produtos: (f: { busca?: string; categoria?: string; local?: string; status?: string; arquivados?: boolean; problema_ml?: boolean } = {}) =>
    http<Produto[]>("GET", `/api/produtos${qs(f)}`),
  categorias: () => http<string[]>("GET", "/api/produtos/categorias"),
  locais: () => http<string[]>("GET", "/api/produtos/locais"),
  renomearLocal: (de: string, para: string) =>
    http<{ local: string; alterados: number }>("POST", "/api/produtos/locais/renomear", { de, para }),
  produto: (id: number) => http<ProdutoDetalhe>("GET", `/api/produtos/${id}`),
  criarProduto: (d: ProdutoForm) => http<ProdutoDetalhe>("POST", "/api/produtos", d),
  atualizarProduto: (id: number, d: ProdutoForm) => http<ProdutoDetalhe>("PUT", `/api/produtos/${id}`, d),
  arquivarProduto: (id: number) => http<void>("DELETE", `/api/produtos/${id}`),
  excluirProduto: (id: number) => http<void>("DELETE", `/api/produtos/${id}?definitivo=true`),
  restaurarProduto: (id: number) => http<ProdutoDetalhe>("POST", `/api/produtos/${id}/restaurar`),
  enviarFoto: (id: number, imagem: Blob) => http<ProdutoDetalhe>("PUT", `/api/produtos/${id}/foto`, imagem),
  removerFoto: (id: number) => http<ProdutoDetalhe>("DELETE", `/api/produtos/${id}/foto`),

  vincular: (id: number, d: VinculoForm) =>
    http<ProdutoDetalhe>("POST", `/api/produtos/${id}/fornecedores`, d),
  atualizarVinculo: (id: number, vid: number, d: VinculoForm) =>
    http<ProdutoDetalhe>("PUT", `/api/produtos/${id}/fornecedores/${vid}`, d),
  desvincular: (id: number, vid: number) => http<ProdutoDetalhe>("DELETE", `/api/produtos/${id}/fornecedores/${vid}`),

  fornecedores: () => http<Fornecedor[]>("GET", "/api/fornecedores"),
  criarFornecedor: (d: FornecedorForm) => http<Fornecedor>("POST", "/api/fornecedores", d),
  atualizarFornecedor: (id: number, d: FornecedorForm) => http<Fornecedor>("PUT", `/api/fornecedores/${id}`, d),
  removerFornecedor: (id: number) => http<void>("DELETE", `/api/fornecedores/${id}`),

  pessoas: (incluirInativos = false) =>
    http<Pessoa[]>("GET", `/api/pessoas${qs({ incluir_inativos: incluirInativos || undefined })}`),
  criarPessoa: (d: PessoaForm) => http<Pessoa>("POST", "/api/pessoas", d),
  atualizarPessoa: (id: number, d: PessoaForm) => http<Pessoa>("PUT", `/api/pessoas/${id}`, d),
  definirAcesso: (id: number, d: { usuario: string; papel: Papel; senha?: string | null }) =>
    http<Pessoa>("PUT", `/api/pessoas/${id}/acesso`, d),
  removerAcesso: (id: number) => http<Pessoa>("DELETE", `/api/pessoas/${id}/acesso`),

  movimentacoes: (f: { produto_id?: number; pessoa_id?: number; tipo?: string; de?: string; ate?: string; limite?: number } = {}) =>
    http<Movimentacao[]>("GET", `/api/movimentacoes${qs(f)}`),
  registrar: (d: MovimentacaoForm) => http<Movimentacao>("POST", "/api/movimentacoes", d),
  desfazer: (id: number) => http<Movimentacao>("POST", `/api/movimentacoes/${id}/desfazer`),

  proprios: (arquivados = false) => http<Proprio[]>("GET", `/api/proprios${qs({ arquivados: arquivados || undefined })}`),
  proprio: (id: number) => http<ProprioDetalhe>("GET", `/api/proprios/${id}`),
  tiposProprios: () => http<string[]>("GET", "/api/proprios/tipos"),

  evolucao: () => http<EvolucaoResumo[]>("GET", "/api/evolucao"),
  evolucaoDe: (proprioId: number) => http<EvolucaoDetalhe>("GET", `/api/evolucao/${proprioId}`),
  anotarMelhoria: (proprioId: number, d: MelhoriaForm) => http<Melhoria>("POST", `/api/evolucao/${proprioId}/melhorias`, d),
  editarMelhoria: (id: number, d: MelhoriaForm) => http<Melhoria>("PUT", `/api/evolucao/melhorias/${id}`, d),
  statusMelhoria: (id: number, d: { status: StatusMelhoria; versao_id: number | null; decisao: string | null }) =>
    http<Melhoria>("PATCH", `/api/evolucao/melhorias/${id}/status`, d),
  apagarMelhoria: (id: number) => http<void>("DELETE", `/api/evolucao/melhorias/${id}`),
  criarVersao: (proprioId: number, d: VersaoForm) => http<Versao>("POST", `/api/evolucao/${proprioId}/versoes`, d),
  editarVersao: (id: number, d: VersaoForm) => http<Versao>("PUT", `/api/evolucao/versoes/${id}`, d),
  apagarVersao: (id: number) => http<void>("DELETE", `/api/evolucao/versoes/${id}`),
  criarProprio: (d: ProprioForm) => http<ProprioDetalhe>("POST", "/api/proprios", d),
  atualizarProprio: (id: number, d: ProprioForm) => http<ProprioDetalhe>("PUT", `/api/proprios/${id}`, d),
  removerProprio: (id: number) => http<void>("DELETE", `/api/proprios/${id}`),
  restaurarProprio: (id: number) => http<ProprioDetalhe>("POST", `/api/proprios/${id}/restaurar`),
  montar: (
    id: number,
    d: {
      quantidade: number;
      pessoa_id: number | null;
      status_inicial: "em_producao" | "pronto";
      observacao: string | null;
      preferencias: Record<number, number>; // peça principal → qual usar primeiro
    },
  ) =>
    http<{ id: number; quantidade: number; unidades: Unidade[] }>("POST", `/api/proprios/${id}/montar`, d),
  cancelarMontagem: (id: number) => http<void>("POST", `/api/proprios/montagens/${id}/cancelar`),
  unidades: (f: { proprio_id?: number; status?: string; projeto_id?: number; busca?: string } = {}) =>
    http<Unidade[]>("GET", `/api/proprios/unidades${qs(f)}`),
  atualizarUnidade: (id: number, d: { status: StatusUnidade; projeto_id: number | null; observacao: string | null; cidade: Cidade | null }) =>
    http<Unidade>("PATCH", `/api/proprios/unidades/${id}`, d),
  eventosUnidade: (id: number) => http<EventoUnidade[]>("GET", `/api/proprios/unidades/${id}/eventos`),

  statusML: () => http<StatusML>("GET", "/api/mercadolivre/status"),
  conectarML: () => http<{ url: string }>("POST", "/api/mercadolivre/conectar"),
  concluirML: (codigo_ou_url: string) => http<StatusML>("POST", "/api/mercadolivre/concluir", { codigo_ou_url }),
  desconectarML: () => http<void>("POST", "/api/mercadolivre/desconectar"),
  atualizarML: () => http<ExecucaoColeta>("POST", "/api/mercadolivre/atualizar"),
  lugaresFora: () => http<string[]>("GET", "/api/mapa/lugares-fora"),
  historicoPrecos: (produtoId: number) => http<PontoPreco[]>("GET", `/api/mercadolivre/historico/${produtoId}`),

  projetos: () => http<Projeto[]>("GET", "/api/projetos"),
  buscarLugar: (q: string) => http<{ nome: string; curto: string | null; lat: number; lng: number }[]>("GET", `/api/projetos/geocodificar${qs({ q })}`),
  mapa: () => http<MapaDados>("GET", "/api/mapa"),
  envios: (produtoId: number) => http<Envio[]>("GET", `/api/produtos/${produtoId}/envios`),
  mudarCidadeEnvio: (movId: number, cidade: Cidade | null) => http<Envio>("PATCH", `/api/movimentacoes/${movId}/cidade`, { cidade }),
  mudarCidadeUnidade: (id: number, cidade: Cidade | null) => http<Unidade>("PATCH", `/api/proprios/unidades/${id}/cidade`, { cidade }),
  definirLocalProjeto: (id: number, d: { lat: number | null; lng: number | null; local_nome: string | null }) =>
    http<{ nome: string; lat: number; lng: number }>("PUT", `/api/projetos/${id}/local`, d),
  tirarLocalProjeto: (id: number) => http<void>("DELETE", `/api/projetos/${id}/local`),
  origemProjetos: () => http<OrigemProjetos>("GET", "/api/projetos/origem"),
  pastaProjetos: (link: string) => http<LeituraProjetos>("POST", "/api/projetos/pasta", { link }),
  atualizarProjetos: () => http<LeituraProjetos>("POST", "/api/projetos/atualizar"),

  statusOneDrive: () => http<StatusOneDrive>("GET", "/api/onedrive/status"),
  conectarOneDrive: () => http<StatusOneDrive>("POST", "/api/onedrive/conectar"),
  verificarOneDrive: () => http<StatusOneDrive>("POST", "/api/onedrive/verificar"),
  pastaOneDrive: (link: string) => http<StatusOneDrive>("POST", "/api/onedrive/pasta", { link }),
  sincronizarOneDrive: () => http<StatusOneDrive>("POST", "/api/onedrive/sincronizar"),
  desconectarOneDrive: () => http<void>("POST", "/api/onedrive/desconectar"),

  compras: () => http<ItemCompra[]>("GET", "/api/compras"),
  adicionarCompra: (d: { produto_id: number; quantidade: number; motivo: string | null }) =>
    http<CompraManual>("POST", "/api/compras/manuais", d),
  removerCompra: (id: number) => http<void>("DELETE", `/api/compras/manuais/${id}`),
  /** POST que devolve arquivo: baixa sem sair da página */
  exportarCompras: async (itens: { produto_id: number; quantidade: number; fornecedor_id: number | null }[]) => {
    const resp = await fetch("/api/compras/exportar.xlsx", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itens }),
    });
    if (!resp.ok) throw new ApiError(`Erro ${resp.status} ao gerar a planilha`, resp.status);
    const nome = /filename="([^"]+)"/.exec(resp.headers.get("content-disposition") ?? "")?.[1] ?? "lista-de-compras.xlsx";
    const url = URL.createObjectURL(await resp.blob());
    const a = Object.assign(document.createElement("a"), { href: url, download: nome });
    // O link precisa estar na página e a URL viva até o navegador começar o download
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  },

  exportarUrl: (tipo: "estoque" | "movimentacoes", f: { de?: string; ate?: string } = {}) =>
    `/api/exportar/${tipo}.xlsx${qs(f)}`,
  exportarFornecedoresUrl: "/api/fornecedores/exportar.xlsx",
};
