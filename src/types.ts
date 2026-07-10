export interface Situation {
  id: string;
  text: string;
  level: 'Passageiro' | 'Tripulante' | 'Piloto';
  aula?: 
    | 'Aula 01 - O vhsys' 
    | 'Aula 02 - Primeiros passos' 
    | 'Aula 03 - Conheça o sistema e o termo de uso' 
    | 'Aula 04 - Sua vez'
    | 'Aula 01 - Concluindo a parametrização' 
    | 'Aula 02 - Módulo de Vendas - Básico' 
    | 'Aula 03 - Módulo de Compras (Básico)' 
    | 'Aula 04 - Módulo de Serviços (Básico)' 
    | 'Aula 05 - Módulo Financeiro (Básico)'
    | 'Aula 01 - Módulo de Transportes (Básico)' 
    | 'Aula 02 - Complementos para o cadastro de produtos' 
    | 'Aula 03 - Emissão de boletos no vhsys' 
    | 'Aula 04 - Recorrências no sistema' 
    | 'Aula 05 - Soluções paliativas e erros';
  tip: string;
  lesson: string;
  helpUrl: string;
  flow?: {
    title: string;
    steps: { title: string; description: string }[];
  };
}

export const SITUATIONS: Situation[] = [
  // Módulo: Passageiro (Básico) - Baseado nas Aulas 01, 02, 03 e 04
  { 
    id: 'p1', 
    text: 'O que é um ERP?', 
    level: 'Passageiro', 
    aula: 'Aula 01 - O vhsys',
    tip: 'Um ERP (Enterprise Resource Planning) é a espinha dorsal da gestão moderna. Ele unifica todos os departamentos — Vendas, Financeiro, Estoque e Fiscal — em um único banco de dados. Isso significa que quando você faz uma venda, o sistema automaticamente baixa o item do estoque e cria um lançamento no contas a receber, eliminando o retrabalho e garantindo que os dados da sua empresa sejam confiáveis para tomadas de decisão estratégicas.', 
    lesson: 'Acesse o Dashboard (Tela Inicial) e identifique como as informações de diferentes módulos (Vendas, Financeiro, Estoque) são centralizadas em blocos na tela inicial.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/o-que-e-um-erp/'
  },
  { 
    id: 'p2', 
    text: 'Propósito vhsys', 
    level: 'Passageiro', 
    aula: 'Aula 01 - O vhsys',
    tip: 'O propósito da vhsys é devolver o tempo ao empreendedor. Através de uma interface intuitiva e automações inteligentes, simplificamos a gestão burocrática para que você possa focar no que realmente importa: a estratégia de crescimento do seu negócio, o atendimento ao cliente e a inovação dos seus produtos ou serviços.', 
    lesson: 'Localize no sistema o menu de "Ajuda" (ícone de interrogação no topo direito) e veja as opções de autoatendimento, como a Central de Ajuda e os Vídeos Tutoriais.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conheca-o-vhsys/'
  },
  { 
    id: 'p3', 
    text: 'Diferenciais de Mercado', 
    level: 'Passageiro', 
    aula: 'Aula 01 - O vhsys',
    tip: 'Suporte rápido, loja de integrações com +35 soluções, interface intuitiva e selo ESG.', 
    lesson: 'Abra a "Loja de Integrações" (ícone de sacola no menu lateral esquerdo) e conte quantas categorias diferentes existem no menu lateral (ex: E-commerce, Logística, etc.).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/loja-de-aplicativos/'
  },
  { 
    id: 'p4', 
    text: 'Visão Geral (Dashboard)', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'O Dashboard é o seu painel de controle. Ele oferece uma visão panorâmica e em tempo real da saúde do seu negócio através de widgets customizáveis. Você pode acompanhar o faturamento do mês, o saldo das contas bancárias e os produtos mais vendidos logo ao abrir o sistema, permitindo identificar rapidamente oportunidades ou gargalos financeiros.', 
    lesson: 'No Dashboard (Tela Inicial), clique no ícone de "Lápis" (Personalizar), tente adicionar um novo bloco de resumo e depois remova-o para entender a flexibilidade da tela.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/visao-geral-dashboard/'
  },
  { 
    id: 'p5', 
    text: 'Menu Novo (Acesso Rápido)', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'O Menu Novo é o seu atalho de produtividade. Localizado estrategicamente no topo do sistema, ele permite que você inicie qualquer operação crítica — como um novo orçamento, pedido de venda ou cadastro de cliente — de qualquer tela em que esteja. É a ferramenta ideal para quem precisa de agilidade no atendimento ao cliente sem perder tempo navegando pelos menus laterais.', 
    lesson: 'Passe o mouse no botão "+" (Novo) no topo do sistema (Menu de Acesso Rápido) e identifique as ações rápidas para Clientes, Produtos, Pedidos e Notas Fiscais.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conheca-o-vhsys/'
  },
  { 
    id: 'p6', 
    text: 'Módulo de Vendas e PDV', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'O Ponto de Venda (PDV) é a solução de frente de caixa otimizada para o varejo físico. Ele foi desenhado para ser extremamente rápido, permitindo a leitura de códigos de barras, fechamento de vendas em segundos e a emissão instantânea da NFC-e. Além disso, gerencia o fluxo de caixa diário (aberturas e fechamentos), garantindo que o dinheiro do balcão esteja sempre conciliado com o sistema.', 
    lesson: 'Acesse o menu "Vendas > PDV" e localize o botão "Abrir PDV". Clique nele para ver a tela de abertura de caixa.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 'p7', 
    text: 'Módulo de Compras', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Gerencia entradas de mercadoria, ordens de compra e o cadastro de fornecedores.', 
    lesson: 'Acesse "Vendas > Clientes", clique em "Adicionar" e identifique quais campos são obrigatórios (marcados com asterisco) para um novo cadastro.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/entrada-de-mercadorias/'
  },
  { 
    id: 'p8', 
    text: 'Módulo de Serviços', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Emissão de NFS-e, Ordens de Serviço e gestão de serviços recorrentes (assinaturas).', 
    lesson: 'Acesse "Serviços > Serviços Recorrentes" e identifique o botão "Adicionar" para entender como criar um contrato de cobrança mensal automática.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/servicos-recorrentes/'
  },
  { 
    id: 'p9', 
    text: 'Módulo Financeiro', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Contas a pagar/receber, extrato, DRE gerencial, fluxo de caixa e conciliação bancária.', 
    lesson: 'Acesse "Financeiro > Contas a Receber" e utilize o filtro de "Período" para visualizar apenas os lançamentos do mês atual.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/contas-a-receber/'
  },
  { 
    id: 'p10', 
    text: 'Módulo de Estoque', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Cadastro de produtos e relatórios de movimentação para controle preciso do saldo.', 
    lesson: 'Vá em "Estoque > Produtos" e localize o botão "Relatórios" (ícone de impressora ou menu de ações) para gerar uma listagem do estoque atual.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastrar-produtos/'
  },
  { 
    id: 'p11', 
    text: 'Módulo de Transporte', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Emissão de CT-e e MDF-e, além do cadastro das transportadoras parceiras.', 
    lesson: 'Vá em "Transporte > CT-e" ou "Transporte > MDF-e" e identifique os botões para emissão de CT-e (Conhecimento de Transporte) e MDF-e (Manifesto de Documentos).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'p12', 
    text: 'Conta Integrada vhsys', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Conta PJ nativa que permite TED, Pix e boletos direto no ERP, automatizando a conciliação.', 
    lesson: 'Clique no ícone de "Banco" (vhsys Bank) no menu superior direito e leia a tela de apresentação para entender como a Conta Integrada automatiza a conciliação.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conta-integrada-vhsys/'
  },
  { 
    id: 'p13', 
    text: 'Extensões vs Integrações', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'Extensões otimizam fluxos internos (ex: Backup); Integrações conectam plataformas externas (ex: Nuvem Shop).', 
    lesson: 'Na Loja de Integrações (ícone de sacola no menu lateral), utilize a barra de busca para encontrar a extensão "Automação" e verifique se ela possui custo mensal ou é gratuita.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/loja-de-aplicativos/'
  },
  { 
    id: 'p14', 
    text: 'Menu Empresa e Logotipo', 
    level: 'Passageiro', 
    aula: 'Aula 02 - Primeiros passos',
    tip: 'A identidade visual da sua empresa começa aqui. Ao configurar o logotipo no menu Empresa, você garante que sua marca seja impressa em todos os documentos gerados pelo vhsys, como Orçamentos, Pedidos de Venda e DANFEs. Isso transmite profissionalismo e credibilidade para seus clientes em cada interação comercial.', 
    lesson: 'Acesse "Configurações > Empresa" e localize o campo "Logotipo" para entender onde o cliente deve subir a imagem da marca dele.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-configurar-o-logotipo/'
  },
  { 
    id: 'p15', 
    text: 'Termos de Uso: Imutabilidade', 
    level: 'Passageiro', 
    aula: 'Aula 03 - Conheça o sistema e o termo de uso',
    tip: 'O vhsys é um software padronizado e não customizável, garantindo a mesma qualidade para todos.', 
    lesson: 'Acesse o rodapé do site institucional da vhsys e localize o link "Termos de Uso" para entender as regras de imutabilidade do software.',
    helpUrl: 'https://vhsys.com.br/termos-de-uso/'
  },
  { 
    id: 'p16', 
    text: 'Nível de Serviço (SLA)', 
    level: 'Passageiro', 
    aula: 'Aula 03 - Conheça o sistema e o termo de uso',
    tip: 'A vhsys se compromete com 99,7% de disponibilidade anual do sistema.', 
    lesson: 'Abra os Termos de Uso no site e utilize o comando "Ctrl+F" para buscar o termo "99,7%" e ler a cláusula de disponibilidade do sistema.',
    helpUrl: 'https://vhsys.com.br/termos-de-uso/'
  },
  { 
    id: 'p17', 
    text: 'Obrigações do Usuário', 
    level: 'Passageiro', 
    aula: 'Aula 03 - Conheça o sistema e o termo de uso',
    tip: 'O cliente é responsável pela veracidade dos dados fiscais (como alíquotas de ISS) e certificado válido.', 
    lesson: 'Vá em "Configurações > Dados da Empresa" e verifique se você consegue localizar o campo de "Alíquota de Imposto" (ISS ou ICMS) para edição.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/dados-da-empresa/'
  },
  { 
    id: 'p18', 
    text: 'Vigência e Renovação', 
    level: 'Passageiro', 
    aula: 'Aula 03 - Conheça o sistema e o termo de uso',
    tip: 'A renovação é automática pelo mesmo período. Alterações de plano (upgrade/downgrade) zeram a vigência.', 
    lesson: 'Acesse "Configurações > Minha Conta" e identifique o campo "Próxima Renovação" para saber quando o plano atual expira.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/alterar-plano-vhsys/'
  },
  { 
    id: 'p19', 
    text: 'Cancelamento e Multa', 
    level: 'Passageiro', 
    aula: 'Aula 03 - Conheça o sistema e o termo de uso',
    tip: 'O aviso deve ser feito com 10 dias de antecedência. A multa por quebra de contrato é de 30% do saldo residual.', 
    lesson: 'No menu de Ajuda (ícone de interrogação no topo), localize o botão "Falar com Consultor" ou "Sucesso do Cliente" para entender o canal de retenção e cancelamento.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-solicitar-suporte/'
  },
  { 
    id: 'p20', 
    text: 'Suporte vhsys: Canais', 
    level: 'Passageiro', 
    aula: 'Aula 04 - Sua vez',
    tip: 'Atendimento humanizado via chat e ticket, de segunda a sexta, das 09h às 18h.', 
    lesson: 'Clique no ícone de "Ajuda" (ícone de interrogação no topo) e localize o botão "Abrir Ticket" para simular o início de um chamado de suporte técnico.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-solicitar-suporte/'
  },
  { 
    id: 'p21', 
    text: 'Autoatendimento', 
    level: 'Passageiro', 
    aula: 'Aula 04 - Sua vez',
    tip: 'Central de Ajuda, Canal no YouTube e aba de Atualizações são ferramentas para o cliente se virar sozinho.', 
    lesson: 'Acesse a "Central de Ajuda" (pelo menu lateral ou ícone de interrogação) e pesquise pelo termo "Certificado Digital" para ver a lista de artigos tutoriais disponíveis.',
    helpUrl: 'https://ajuda.vhsys.com.br/'
  },
  { 
    id: 'p22', 
    text: 'Base de Colaborador', 
    level: 'Passageiro', 
    aula: 'Aula 04 - Sua vez',
    tip: 'O ambiente de colaborador é uma base de testes (sandbox) onde você pode treinar novos funcionários, testar integrações e explorar o sistema sem afetar seus dados reais ou fiscais.', 
    lesson: 'A atividade consiste em criar uma nova base de colaborador, preenchendo os dados necessários e entendendo como o sistema separa o ambiente de testes do ambiente real.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-criar-uma-base-de-colaborador/',
    flow: {
      title: 'Fluxo de Criação da Base de Colaborador',
      steps: [
        { title: 'Acesso', description: 'Acesse o menu Configurações > Minha Conta no topo do sistema.' },
        { title: 'Unidades', description: 'Localize a seção "Unidades e Bases" para gerenciar seus ambientes.' },
        { title: 'Nova Base', description: 'Clique no botão "Criar Base de Colaborador".' },
        { title: 'Dados', description: 'Preencha o nome da base (ex: Treinamento Vendas) e selecione as permissões iniciais.' },
        { title: 'Confirmação', description: 'Confirme a criação. O sistema levará alguns segundos para preparar o ambiente.' },
        { title: 'Alternância', description: 'Use o seletor de unidades no topo da tela para entrar na nova base de testes.' }
      ]
    }
  },

  // Módulo: Tripulante (Intermediário) - Aula 01: Concluindo Parametrização
  { 
    id: 't1', 
    text: 'Complemento de Dados (CCC/Sintegra)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'A Inscrição Estadual (IE) e o CNAE são fundamentais para a legalidade fiscal. Se o cliente não possui esses dados, o CCC (Cadastro Centralizado de Contribuintes) ou o Sintegra são as fontes oficiais de consulta. O preenchimento correto desses campos é o que define se a sua empresa pode emitir notas fiscais de produto e quais alíquotas de impostos serão aplicadas corretamente.', 
    lesson: 'Acesse "Configurações > Dados da Empresa" e identifique o campo "Inscrição Estadual". Tente preencher com um número fictício e veja se o sistema valida o formato.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/dados-da-empresa/'
  },
  { 
    id: 't2', 
    text: 'Ambiente de Homologação vs Produção', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'Sempre realize as primeiras configurações e testes em ambiente de Homologação antes de passar para Produção.', 
    lesson: 'Vá em "Configurações > Parâmetros do Sistema > Gerais" e localize o campo "Ambiente de Emissão" para entender como alternar entre testes e real.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/parametros-gerais/'
  },
  { 
    id: 't3', 
    text: 'Ajuste de Numeração de Notas', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'A continuidade é vital na transição de sistemas. Se você já emitia notas fiscais em outro software, deve informar ao vhsys qual foi o número da última nota autorizada. Isso garante que a sequência numérica exigida pela SEFAZ não seja interrompida, evitando rejeições por duplicidade ou saltos de numeração que podem gerar problemas com a fiscalização.', 
    lesson: 'Acesse "Configurações > Parâmetros > Vendas" e role até o final da página para encontrar os campos "Última NFe" e "Última NFCe".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configuracoes-de-notas-fiscais/'
  },
  { 
    id: 't4', 
    text: 'Configuração de Tributos (NFe)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'A parametrização de ICMS, IPI, PIS e COFINS na aba de Nota Fiscal facilita o preenchimento automático dos documentos.', 
    lesson: 'Navegue até "Configurações > Parâmetros > Nota Fiscal" e identifique o campo "CFOP Padrão" para entender como automatizar a emissão.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configuracoes-de-notas-fiscais/'
  },
  { 
    id: 't5', 
    text: 'CSC Token (NFCe)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'O Código de Segurança do Contribuinte (CSC) é obrigatório para emitir Notas de Consumidor e deve ser pego na SEFAZ.', 
    lesson: 'Acesse "Configurações > Parâmetros > Nota Fiscal de Consumidor" e localize o campo "CSC Token" para entender onde inserir o código da SEFAZ.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 't6', 
    text: 'Particularidade Santa Catarina (TTD 707)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'Em SC, é necessário o TTD 707 e o Código de Desenvolvedor vhsys para integrar com a NFCe.', 
    lesson: 'Abra o PDV (Vendas > PDV), clique em "Abrir PDV" e procure pelo botão "Menu Fiscal" no rodapé para ver os dados do desenvolvedor.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 't7', 
    text: 'Gestão de Usuários e Permissões', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'O administrador pode limitar o acesso de usuários a módulos específicos ou ações como excluir e editar.', 
    lesson: 'Vá em "Configurações > Gestão de Usuários", clique em "Adicionar" e explore as abas de permissões por módulo (Vendas, Estoque, etc.).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/gestao-de-usuarios/'
  },
  { 
    id: 't8', 
    text: 'Cadastro de Clientes (Busca por CNPJ)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'Ao cadastrar uma Pessoa Jurídica, use a lupa de busca por CNPJ para preencher razão social e endereço automaticamente.', 
    lesson: 'Inicie um novo cadastro de cliente em "Vendas > Clientes", mude para "Pessoa Jurídica" e teste a busca automática digitando o CNPJ da vhsys (11.041.340/0001-44).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-clientes/'
  },
  { 
    id: 't9', 
    text: 'Importação via Planilha (CSV)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'Recomendamos importar no máximo 1000 linhas por vez para evitar sobrecarga e manter o formato CSV original.', 
    lesson: 'Acesse "Vendas > Clientes > Importar" e localize o link "Baixar Planilha de Exemplo" para entender a estrutura de colunas do CSV.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/importar-clientes/'
  },
  { 
    id: 't10', 
    text: 'NCM e GTIN no Cadastro de Produtos', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'O NCM (Nomenclatura Comum do Mercosul) classifica o produto para fins fiscais e tributários, enquanto o GTIN é o código de barras internacional. O preenchimento correto é obrigatório para a emissão de Notas Fiscais e evita que sua mercadoria seja retida em fiscalizações ou que você pague impostos incorretos.', 
    lesson: 'Abra o cadastro de um produto em "Estoque > Produtos", vá na aba "Fiscais e Tributárias" e utilize a busca assistida no campo "NCM" digitando "Mouse".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-produtos/'
  },
  { 
    id: 't11', 
    text: 'Estoque Mínimo e Máximo', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'Defina o estoque mínimo para que o sistema gere alertas automáticos quando o produto estiver acabando.', 
    lesson: 'No cadastro de um produto, vá na aba "Estoque", defina o "Estoque Mínimo" como 5 e salve para entender o gatilho de alerta.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-produtos/'
  },
  { 
    id: 't12', 
    text: 'Ajuste de Estoque Manual', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'Use a opção "Ver Estoque > Movimentar" para corrigir contagens incorretas sem precisar de uma nota de entrada.', 
    lesson: 'Na listagem de produtos em "Estoque > Produtos", clique em Ações > Ver Estoque e utilize o botão "Movimentar" para adicionar 10 unidades de ajuste manual.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/movimentacao-de-estoque/'
  },
  { 
    id: 't13', 
    text: 'Cadastro de Serviços (ISSQN)', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'As regras de serviço (alíquota ISS) são configuradas em Parâmetros > Nota Fiscal de Serviço.', 
    lesson: 'Acesse "Serviços > Serviços", clique em "Adicionar" e localize o campo "Lista de Serviços (LC 116)" para vincular o código municipal.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-servicos/'
  },
  { 
    id: 't14', 
    text: 'Comissões de Vendedores', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'A comissão pode ser liberada integralmente no faturamento ou parcialmente conforme o pagamento das parcelas.', 
    lesson: 'Acesse "Vendas > Vendedores", cadastre um novo vendedor e na aba "Dados Adicionais", defina uma comissão de 10% sobre o faturamento.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-vendedores/'
  },
  { 
    id: 't15', 
    text: 'Contas Bancárias no ERP', 
    level: 'Tripulante', 
    aula: 'Aula 01 - Concluindo a parametrização',
    tip: 'As contas no ERP espelham o banco real para controle financeiro, mas não realizam transações bancárias sozinhas.', 
    lesson: 'Vá em "Financeiro > Contas Bancárias", clique em "Adicionar" e identifique o check "Conta padrão para receitas" na configuração do banco.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/contas-bancarias/'
  },

  // Módulo: Tripulante (Intermediário) - Aula 02: Módulo de Vendas - Básico
  { 
    id: 't16', 
    text: 'Orçamentos: Envio via WhatsApp/E-mail', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'Utilize os dados de contato do cadastro do cliente para enviar orçamentos rapidamente via WhatsApp ou E-mail direto do sistema.', 
    lesson: 'Crie um orçamento de teste em "Vendas > Orçamentos" e, após salvar, clique em "Ações > Enviar por WhatsApp" para ver o link gerado.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/orcamentos-de-venda/'
  },
  { 
    id: 't17', 
    text: 'Conversão: Orçamento em Pedido', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'A integração permite transformar um orçamento aprovado em pedido com um clique, mantendo todo o histórico e dados.', 
    lesson: 'Acesse a listagem de Orçamentos em "Vendas > Orçamentos", selecione um registro "Em Aberto" e utilize a opção "Ações > Gerar Pedido" para converter a venda.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/orcamentos-de-venda/'
  },
  { 
    id: 't18', 
    text: 'Lançamento de Estoque e Contas', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'No Pedido, o lançamento de estoque (baixa) e de contas (financeiro) pode ser feito manualmente ou via extensão de Automação.', 
    lesson: 'Em um Pedido de Venda em "Vendas > Pedidos de Venda", clique em "Ações" e utilize os botões "Lançar Estoque" e "Lançar Contas" para atualizar o sistema.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/pedidos-de-venda/'
  },
  { 
    id: 't19', 
    text: 'Lançamento de Comissão do Vendedor', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'Para que a comissão apareça nos relatórios, é obrigatório marcar a opção de lançamento de comissão ao lançar as contas do pedido.', 
    lesson: 'Simule o lançamento de contas de um pedido em "Vendas > Pedidos de Venda" que tenha um vendedor vinculado e marque o check "Lançar Comissão do Vendedor".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-vendedores/'
  },
  { 
    id: 't20', 
    text: 'Impressão: Pedido vs Produção', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'O Pedido detalha valores e pagamentos; a Produção oculta preços, sendo ideal para separação de itens no estoque.', 
    lesson: 'No botão "Ações" de um pedido em "Vendas > Pedidos de Venda", clique em "Imprimir Pedido" e depois em "Imprimir Produção" para notar a ausência de preços na segunda opção.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/pedidos-de-venda/'
  },
  { 
    id: 't21', 
    text: 'Natureza de Operação e CFOP', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'A Natureza de Operação (ex: Venda de Mercadoria) define o CFOP e o comportamento fiscal da nota. Consulte sempre o contador.', 
    lesson: 'Inicie a emissão de uma NFe em "Vendas > Notas Fiscais > de Produto (NFe)" e altere a "Natureza de Operação" para "Devolução" para ver o CFOP mudar automaticamente para a série 1.200 ou 2.200.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/natureza-de-operacao/'
  },
  { 
    id: 't22', 
    text: 'Pré-visualização da DANFE', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'Antes de emitir oficialmente, use a pré-visualização para validar os dados com a contabilidade e evitar rejeições.', 
    lesson: 'Na tela de edição de uma Nota Fiscal em "Vendas > Notas Fiscais > de Produto (NFe)" (antes de emitir), clique em Ações > Pré-visualizar NFe para gerar o PDF de conferência (DANFE).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-nfe/'
  },
  { 
    id: 't23', 
    text: 'Status da Nota: Emitida, Rejeitada, Denegada', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'Emitida (OK), Rejeitada (erro de preenchimento corrigível), Denegada (irregularidade fiscal do emitente ou destinatário - irreversível).', 
    lesson: 'Pesquise na Central de Ajuda o termo "Nota Denegada" para entender o que fazer nessa situação.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/rejeicoes-de-notas-fiscais/'
  },
  { 
    id: 't24', 
    text: 'NFCe: Natureza Fixa e CSC Token', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'Diferente da NFe, a NFCe tem naturezas fixas (venda interna) e exige obrigatoriamente o CSC Token configurado.', 
    lesson: 'Acesse "Vendas > Notas Fiscais > de Consumidor (NFCe)", clique em "Adicionar" e note que a Natureza de Operação já vem travada como "Venda".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 't25', 
    text: 'PDV: Configuração de Caixa e Permissões', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'No PDV, você define valores mínimos/máximos de caixa e quais usuários podem fazer sangrias ou reforços.', 
    lesson: 'Vá em "Vendas > PDV > Alterar Parâmetros" e na aba "Permissões do Caixa", desmarque a opção "Permitir Sangria" para um usuário teste.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 't26', 
    text: 'PDV: Abertura e Valor de Troco', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'A abertura de caixa exige a indicação do valor de troco inicial e a conta bancária de onde o dinheiro está saindo.', 
    lesson: 'Clique em "Abrir PDV", selecione o caixa e preencha o campo "Valor de Abertura" com R$ 50,00 para simular o troco inicial.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 't27', 
    text: 'PDV: Tipos de Fechamento de Venda', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'O PDV permite finalizar a venda de 3 formas: Simples (baixa estoque/contas), com Recibo ou com Emissão de NFCe.', 
    lesson: 'No PDV, após adicionar um item, clique em "Pagamento" e identifique os botões "Finalizar", "Finalizar com Recibo" e "Finalizar com NFC-e".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 't28', 
    text: 'Relatórios de Movimentação do PDV', 
    level: 'Tripulante', 
    aula: 'Aula 02 - Módulo de Vendas - Básico',
    tip: 'Consulte todas as aberturas, fechamentos, sangrias e vendas realizadas em cada caixa da loja.', 
    lesson: 'Acesse "Vendas > PDV > Mais Ações > Relatório de Movimentações" e filtre pelo caixa que você abriu hoje para ver o saldo.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },

  // Módulo: Tripulante (Intermediário) - Aula 03: Módulo de Compras - Básico
  { 
    id: 't29', 
    text: 'Ordem de Compra: Propósito e Fluxo', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'A Ordem de Compra é um "pedido ao contrário": você solicita produtos ao fornecedor para repor seu estoque.', 
    lesson: 'Acesse "Compras > Ordem de Compra", clique em "Adicionar" e selecione um fornecedor para simular uma solicitação de reposição de estoque.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/ordem-de-compra/'
  },
  { 
    id: 't30', 
    text: 'Ordem de Compra: Lançamento Financeiro', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'É possível lançar as contas a pagar direto da Ordem de Compra para já ter a previsão financeira do gasto.', 
    lesson: 'Em uma Ordem de Compra salva em "Compras > Ordem de Compra", clique em "Ações > Lançar Contas" para criar a previsão de pagamento no Contas a Pagar.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/ordem-de-compra/'
  },
  { 
    id: 't31', 
    text: 'Entrada de Mercadoria: Conversão de OC', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'Quando os produtos chegam, você transforma a Ordem de Compra em Entrada de Mercadoria para oficializar o estoque.', 
    lesson: 'Na listagem de Ordem de Compra em "Compras > Ordem de Compra", selecione uma OC aprovada e utilize a opção "Ações > Gerar Entrada de Mercadoria".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/entrada-de-mercadorias/'
  },
  { 
    id: 't32', 
    text: 'Entrada de Mercadoria: Lançamento de Estoque', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'Diferente da Ordem de Compra, a Entrada de Mercadoria é o processo que efetivamente aumenta o saldo do seu estoque.', 
    lesson: 'Após salvar uma Entrada de Mercadoria em "Compras > Entrada de Mercadoria", clique em "Ações > Lançar Estoque" e depois confira o saldo atualizado no menu Estoque > Produtos.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/entrada-de-mercadorias/'
  },
  { 
    id: 't33', 
    text: 'Entrada de Mercadoria: Correção de Custo', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'Na entrada manual, você pode atualizar o valor de custo do produto caso o fornecedor tenha alterado o preço na nota.', 
    lesson: 'Na tela de edição de uma Entrada de Mercadoria manual em "Compras > Entrada de Mercadoria", altere o "Valor Unitário" de um item para simular um reajuste de preço do fornecedor.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/entrada-de-mercadorias/'
  },
  { 
    id: 't34', 
    text: 'Devolução de Compra: Natureza de Operação', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'Para devolver produtos ao fornecedor, emita uma nota com Natureza de Devolução e referencie a chave de acesso da nota original.', 
    lesson: 'Acesse uma Entrada de Mercadoria já salva em "Compras > Entrada de Mercadoria" e localize a opção "Ações > Gerar Nota Fiscal de Devolução" para iniciar o estorno fiscal.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/nota-fiscal-de-devolucao-de-compra/'
  },
  { 
    id: 't35', 
    text: 'Importação de XML: Cadastro Automático', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'Ao importar o XML do fornecedor, o sistema identifica se o produto/fornecedor já existe ou se precisa cadastrá-los na hora.', 
    lesson: 'Acesse "Compras > Entrada de Mercadorias > Importar XML" e selecione um arquivo .xml para ver como o sistema sugere o vínculo com produtos existentes.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/entrada-de-mercadorias-via-xml/'
  },
  { 
    id: 't36', 
    text: 'Importação de XML: Conversão de Unidades', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'Se você compra em "Caixa" mas vende em "Unidade", use a conversão no XML para desmembrar os itens corretamente no estoque.', 
    lesson: 'Na tela de importação de XML, clique no ícone de engrenagem ao lado de um produto e utilize o campo "Fator de Conversão" (ex: de 1 para 12).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/entrada-de-mercadorias-via-xml/'
  },
  { 
    id: 't37', 
    text: 'Importar da Receita: Busca Automática', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'O sistema usa seu Certificado Digital para buscar na SEFAZ todas as notas emitidas contra o seu CNPJ automaticamente.', 
    lesson: 'Acesse "Compras > Entrada de Mercadorias" e utilize o botão "Importar da Receita" para listar as notas emitidas contra o seu CNPJ.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/importar-notas-da-receita-federal/'
  },
  { 
    id: 't38', 
    text: 'O que é o NSU (Número Sequencial Único)', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'O NSU identifica as notas na Receita Federal. Ao importar notas, o sistema segue essa numeração para não pular documentos.', 
    lesson: 'Na tela de Importar da Receita, identifique o campo "NSU" e entenda que ele serve para sincronizar a busca de notas na SEFAZ.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/importar-notas-da-receita-federal/'
  },
  { 
    id: 't39', 
    text: 'Rastreabilidade e Custo Médio', 
    level: 'Tripulante', 
    aula: 'Aula 03 - Módulo de Compras (Básico)',
    tip: 'A entrada correta garante o cálculo preciso do custo médio e da margem de lucro, evitando furos no financeiro e estoque.', 
    lesson: 'Acesse o cadastro de um produto que teve entrada recente e veja como o sistema atualizou o campo "Valor de Custo" automaticamente.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastro-de-produtos/'
  },

  // Módulo: Tripulante (Intermediário) - Aula 04: Módulo de Serviços - Básico
  { 
    id: 't40', 
    text: 'Ordem de Serviço (OS) vs Orçamento', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'No sistema, a prática é similar, mas a nomenclatura muda na impressão. Use OS para formalizar e Orçamento para sondagem.', 
    lesson: 'Acesse "Serviços > Ordem de Serviço", inicie uma Nova Ordem de Serviço e alterne o campo "Tipo de Documento" entre "Ordem de Serviço" e "Orçamento" para ver a mudança de título.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/ordem-de-servico/'
  },
  { 
    id: 't41', 
    text: 'OS com Produtos e Serviços', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'O grande diferencial da OS vhsys é permitir incluir peças (produtos) e mão de obra (serviços) no mesmo documento.', 
    lesson: 'Crie uma OS em "Serviços > Ordem de Serviço", adicione o serviço "Mão de Obra" e o produto "Peça de Reposição" para visualizar os subtotais de cada categoria.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/ordem-de-servico/'
  },
  { 
    id: 't42', 
    text: 'Campos Específicos da OS', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'Utilize os campos de "Equipamento", "Problema Detectado" e "Laudo Técnico" para detalhar o atendimento ao cliente.', 
    lesson: 'Na edição da OS em "Serviços > Ordem de Serviço", vá até a aba "Detalhes" e preencha os campos "Equipamento", "Problema" e "Laudo Técnico" com dados de teste.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/ordem-de-servico/'
  },
  { 
    id: 't43', 
    text: 'Lançamentos via OS', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'Assim como no pedido, a OS permite lançar as contas no financeiro e dar baixa automática nas peças utilizadas no estoque.', 
    lesson: 'No botão "Ações" de uma OS salva em "Serviços > Ordem de Serviço", utilize as opções "Lançar Contas" e "Lançar Estoque" para processar o financeiro e as peças.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/ordem-de-servico/'
  },
  { 
    id: 't44', 
    text: 'Emissão de Notas a partir da OS', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'Legalmente, se houver peças e serviços, deve-se emitir a NF-e (venda) e a NFS-e (serviço) separadamente.', 
    lesson: 'Em uma OS em "Serviços > Ordem de Serviço" que contenha produtos e serviços, clique em "Ações" e identifique os botões separados para emitir a Nota de Serviço e a Nota de Venda.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emitir-nota-fiscal-de-servico-nfse/'
  },
  { 
    id: 't45', 
    text: 'O que é o RPS?', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'O Recibo Provisório de Serviços (RPS) é um documento temporário enviado à prefeitura antes da conversão em NFS-e.', 
    lesson: 'Acesse "Configurações > Parâmetros > Serviços" e localize os campos "Série RPS" e "Próximo Número RPS" para configurar a sequência.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configurar-nota-fiscal-de-servico-nfse/'
  },
  { 
    id: 't46', 
    text: 'Cadastro de Atividades (LC 116)', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'Para emitir NFS-e, é obrigatório cadastrar as atividades que a empresa presta, seguindo o padrão municipal ou a LC 116.', 
    lesson: 'Em "Configurações > Parâmetros > Serviços", clique em "Adicionar Atividade" e selecione um código da lista padrão da prefeitura.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configurar-nota-fiscal-de-servico-nfse/'
  },
  { 
    id: 't47', 
    text: 'NFS-e Nacional', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'Alguns municípios já exigem o padrão de NFS-e Nacional. Verifique com a contabilidade se a empresa deve aderir a essa regra.', 
    lesson: 'Nos "Configurações > Parâmetros > Serviços", identifique o check "Habilitar Nota Fiscal de Serviço Nacional" e veja quais campos extras de regime tributário aparecem.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/nota-fiscal-de-servico-eletronica-nacional-nfs-e/'
  },
  { 
    id: 't48', 
    text: 'Cidades Homologadas para NFS-e', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'A emissão de NFS-e depende da homologação da vhsys com a prefeitura. Consulte sempre a Dashboard de Cidades.', 
    lesson: 'Acesse a Central de Ajuda e busque pelo artigo "Cidades Homologadas" para entender a diferença entre os status de integração municipal.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cidades-homologadas-para-emissao-de-nfse/'
  },
  { 
    id: 't49', 
    text: 'Status "Homologada, Verificar"', 
    level: 'Tripulante', 
    aula: 'Aula 04 - Módulo de Serviços (Básico)',
    tip: 'Significa que não houve emissões recentes na cidade. É necessário realizar um teste para garantir que as regras da prefeitura não mudaram.', 
    lesson: 'Abra a Dashboard de Cidades Homologadas e utilize o filtro lateral para encontrar uma prefeitura com o status "Verificar".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cidades-homologadas-para-emissao-de-nfse/'
  },

  // Módulo: Tripulante (Intermediário) - Aula 05: Módulo Financeiro - Básico
  { 
    id: 't50', 
    text: 'Contas a Receber e a Pagar', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Estes são os módulos críticos que alimentam todo o financeiro. Vendas geram Receber e Compras geram Pagar.', 
    lesson: 'Acesse "Financeiro > Contas a Receber" e utilize os filtros de status para listar apenas as contas com a tarja vermelha de "Atrasado".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/contas-a-receber/'
  },
  { 
    id: 't51', 
    text: 'Lançamento Manual de Receita', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Se o cliente não usa o módulo de vendas, ele pode registrar entradas financeiras manualmente para controle.', 
    lesson: 'Em "Financeiro > Contas a Receber", clique em "Adicionar" e preencha uma receita manual com valor de R$ 100,00 e vencimento para hoje.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/contas-a-receber/'
  },
  { 
    id: 't52', 
    text: 'Liquidação (Baixa) de Contas', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Liquidar uma conta é informar ao sistema que o valor foi pago. Isso alimenta o Extrato e o Fluxo de Caixa.', 
    lesson: 'Selecione uma conta "Em Aberto" em "Financeiro > Contas a Receber", clique no status e utilize a aba "Baixa Manual" para confirmar o recebimento do valor.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/liquidar-contas-a-receber/'
  },
  { 
    id: 't53', 
    text: 'Baixa Parcial e Saldo Remanescente', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Se o cliente pagou apenas parte do valor, você pode lançar um pagamento parcial e o sistema manterá o saldo restante em aberto.', 
    lesson: 'Na tela de Baixa Manual, informe um valor parcial (ex: metade do total) e clique em "Lançar Pagamento Parcial" para ver o saldo restante.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/liquidar-contas-a-receber/'
  },
  { 
    id: 't54', 
    text: 'Liquidação em Massa', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Para agilizar o dia a dia, você pode selecionar vários lançamentos e liquidá-los de uma só vez via "Mais Ações".', 
    lesson: 'Selecione três contas em atraso na listagem em "Financeiro > Contas a Receber" e utilize o botão "Mais Ações > Liquidar Contas" para dar baixa em todas simultaneamente.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/liquidar-contas-a-receber/'
  },
  { 
    id: 't55', 
    text: 'Estorno de Pagamentos', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Caso uma conta tenha sido baixada incorretamente, você pode estornar o pagamento para que ela volte ao status anterior.', 
    lesson: 'Localize uma conta com status "Liquidado" em "Financeiro > Contas a Receber", clique sobre ele e utilize o botão "Estornar Pagamento" para reabrir o lançamento.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/estornar-contas/'
  },
  { 
    id: 't56', 
    text: 'Conciliação via OFX', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'A conciliação OFX permite espelhar seu extrato bancário real no ERP, vinculando ou criando lançamentos automaticamente.', 
    lesson: 'Acesse "Financeiro > Conciliação" e identifique o botão "Importar OFX" para entender como subir o extrato do banco para o ERP.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conciliacao-bancaria/'
  },
  { 
    id: 't57', 
    text: 'Categorias vs Centros de Custo', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Categorias dividem O QUE é o gasto (ex: Aluguel); Centros de Custo dividem QUEM gastou (ex: Setor Comercial).', 
    lesson: 'Abra os detalhes de um lançamento financeiro e identifique os campos "Categoria" (ex: Vendas) e "Centro de Custo" (ex: Comercial).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/categorias-financeiras/'
  },
  { 
    id: 't58', 
    text: 'Rateio de Despesas', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'O rateio permite dividir uma única despesa entre vários centros de custo por percentual (ex: 50% Suporte, 50% Vendas).', 
    lesson: 'No "Financeiro > Contas a Pagar", abra a aba "Rateio" de uma conta e divida o valor entre dois Centros de Custo (ex: 50% para cada).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/rateio-de-centro-de-custo/'
  },
  { 
    id: 't59', 
    text: 'Extrato Financeiro', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'O Extrato mostra apenas o que já foi liquidado. Lançamentos feitos direto no Extrato criam automaticamente uma conta vinculada.', 
    lesson: 'Acesse "Financeiro > Extrato" e utilize o filtro de "Conta Bancária" para ver as movimentações exclusivas do banco que você cadastrou.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/extrato-financeiro/'
  },
  { 
    id: 't60', 
    text: 'DRE Gerencial: Modelos e Categorias', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Para um valor aparecer no DRE, o lançamento PRECISA ter uma categoria vinculada e uma data de emissão preenchida.', 
    lesson: 'Vá em "Financeiro > DRE Gerencial", clique em "Gerenciar Modelos" e veja como as categorias financeiras são agrupadas no relatório.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/dre-gerencial/'
  },
  { 
    id: 't61', 
    text: 'Fluxo de Caixa: Previsto vs Realizado', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'O Previsto considera datas de vencimento; o Realizado considera as datas de liquidação (baixa).', 
    lesson: 'Acesse "Financeiro > Fluxo de Caixa" e utilize la aba "Extrato Detalhado" para ver a diferença entre lançamentos "Previstos" e "Realizados".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/fluxo-de-caixa/'
  },
  { 
    id: 't62', 
    text: 'Condições de Pagamento Customizadas', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Crie regras como "30/60/90 dias" para automatizar o preenchimento de parcelas e juros em pedidos e OS.', 
    lesson: 'Acesse "Configurações > Condições de Pagamento" e crie uma regra chamada "30/60/90" com 3 parcelas e intervalo de 30 dias.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/condicoes-de-pagamento/'
  },
  { 
    id: 't63', 
    text: 'Parâmetros Financeiros: Dias Úteis', 
    level: 'Tripulante', 
    aula: 'Aula 05 - Módulo Financeiro (Básico)',
    tip: 'Você pode configurar o sistema para não permitir vencimentos em fins de semana, jogando a data para o próximo dia útil.', 
    lesson: 'Vá em "Configurações > Parâmetros do Sistema > Financeiro" e identifique o check "Considerar somente dias úteis para vencimentos" para evitar cobranças em feriados.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/parametros-financeiro/'
  },

  // Módulo: Piloto (Avançado) - Aula 01: Módulo de Transportes - Básico
  { 
    id: 'pi1', 
    text: 'CT-e vs MDF-e', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'O transporte de cargas exige documentos específicos: o CT-e (Conhecimento de Transporte Eletrônico) formaliza a prestação do serviço e a cobrança do frete, enquanto o MDF-e (Manifesto Eletrônico de Documentos Fiscais) agrupa todas as notas da carga para fins de fiscalização em trânsito. Entender essa diferença é crucial para evitar multas pesadas e retenção de veículos em postos fiscais.', 
    lesson: 'Acesse o menu "Transporte" e identifique os botões para emissão de CT-e e MDF-e, entendendo que são documentos distintos.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'pi2', 
    text: 'Parâmetros de Transporte', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'Antes de emitir, é obrigatório configurar a série e a numeração sequencial para CT-e e MDF-e nos parâmetros do sistema.', 
    lesson: 'Vá em "Configurações > Parâmetros do Sistema > Transportes" e localize onde definir a série e o próximo número do CT-e.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configuracoes-de-transporte/'
  },
  { 
    id: 'pi3', 
    text: 'RNTRC Obrigatório', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'O Registro Nacional de Transportadores Rodoviários de Carga (RNTRC) é indispensável para transportadoras emitirem CT-e legalmente.', 
    lesson: 'Acesse "Transporte > CT-e" e localize o campo obrigatório para preenchimento do RNTRC na aba de informações do transportador.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'pi4', 
    text: 'Definição do Tomador', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'O tomador é quem paga pelo frete. Pode ser o remetente, o destinatário, o expedidor ou o recebedor.', 
    lesson: 'Na edição de um CT-e em "Transporte > CT-e", identifique o campo "Tomador" e veja como o sistema altera os dados do pagador conforme sua escolha.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'pi5', 
    text: 'Unidades e Medidas da Carga', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'É necessário declarar o valor da carga e as unidades de medida (peso, volume, caixas) para fiscalização rodoviária.', 
    lesson: 'No "Transporte > CT-e", localize a aba de informações da carga e adicione uma nova unidade de medida (ex: KG) com o peso correspondente.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'pi6', 
    text: 'Vinculação de Notas (Chaves de Acesso)', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'O CT-e deve conter as chaves de acesso (44 dígitos) de todas as notas fiscais que estão sendo transportadas.', 
    lesson: 'Na aba de documentos vinculados do CT-e em "Transporte > CT-e", tente inserir uma chave de acesso fictícia para entender a validação do campo.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'pi7', 
    text: 'ICMS e Partilha no Transporte', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'Transportes interestaduais podem exigir a partilha de ICMS. O CST e a alíquota devem ser validados com a contabilidade.', 
    lesson: 'Acesse a aba "Fiscal e Tributária" do CT-e em "Transporte > CT-e" e identifique os campos de CST e Base de Cálculo do ICMS.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-ct-e/'
  },
  { 
    id: 'pi8', 
    text: 'MDF-e: Percurso Obrigatório', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'Se o transporte passar por estados intermediários, eles devem ser informados no MDF-e em ordem sequencial.', 
    lesson: 'Crie um MDF-e em "Transporte > MDF-e" saindo de um estado e chegando em outro não vizinho, e adicione o estado de percurso corretamente.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-mdf-e/'
  },
  { 
    id: 'pi9', 
    text: 'Tipo de Emitente no MDF-e', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'Transportadoras anexam CT-e; empresas que transportam carga própria anexam a NF-e de venda.', 
    lesson: 'No "Transporte > MDF-e", altere o "Tipo do Emitente" e observe como o sistema muda a opção de documento a ser anexado (CT-e ou NF-e).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-mdf-e/'
  },
  { 
    id: 'pi10', 
    text: 'Veículo, Condutor e Reboque', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'O MDF-e exige placa, tara do veículo, CPF do motorista e dados do reboque para validade jurídica.', 
    lesson: 'Localize a aba de "Modal Rodoviário" no MDF-e em "Transporte > MDF-e" e preencha os dados de placa e condutor para simular a emissão.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-mdf-e/'
  },
  { 
    id: 'pi11', 
    text: 'Encerramento do MDF-e', 
    level: 'Piloto', 
    aula: 'Aula 01 - Módulo de Transportes (Básico)',
    tip: 'Após a entrega, o MDF-e deve ser encerrado para liberar o veículo e o motorista para novos transportes na SEFAZ.', 
    lesson: 'Na listagem de MDF-e em "Transporte > MDF-e", identifique um documento emitido e localize a opção "Ações > Encerrar MDF-e" para finalizar o ciclo.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/emissao-de-mdf-e/'
  },

  // Módulo: Piloto (Avançado) - Aula 02: Complementos para o cadastro
  { 
    id: 'pi12', 
    text: 'Grade de Produto e Variações', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'A Grade de Produtos é a solução ideal para quem vende itens com múltiplas variações, como roupas (P, M, G) ou eletrônicos (Cores, Voltagem). Em vez de cadastrar centenas de produtos separados, você cria uma única grade e o sistema gerencia o estoque individual de cada variação, mantendo seu catálogo organizado e facilitando a análise de vendas por atributo.', 
    lesson: 'Acesse "Estoque > Grade de Produto" e simule a criação de uma nova grade chamada "Armazenamento" com as variações 16GB, 32GB e 64GB.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/grade-de-produtos/'
  },
  { 
    id: 'pi13', 
    text: 'Cadastro de Produto with Variação', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'Ao marcar "Produto com Variação", a aba de estoque some do cadastro principal, pois cada variação terá seu próprio controle.', 
    lesson: 'Inicie o cadastro de um produto em "Estoque > Produtos", marque a opção "Produto com Variação" e adicione as variações da grade que você criou.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastrar-produtos-com-variacoes/'
  },
  { 
    id: 'pi14', 
    text: 'Imutabilidade e Importação de Variações', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'Atenção: Não é possível desfazer um cadastro de variação após salvo, e as variações devem ser inseridas manualmente (não via importação).', 
    lesson: 'No cadastro de um produto com variação em "Estoque > Produtos", tente localizar onde inserir o código de barras específico para cada variação.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/cadastrar-produtos-com-variacoes/'
  },
  { 
    id: 'pi15', 
    text: 'Relatório de Inventário (Ajuste em Massa)', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'O Inventário é a forma mais rápida de acertar o saldo de estoque de vários produtos (ou variações) de uma só vez.', 
    lesson: 'Acesse "Estoque > Relatórios > Inventário", pesquise por um termo e simule o ajuste de saldo de 10 unidades para os itens listados.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/relatorio-de-inventario/'
  },
  { 
    id: 'pi16', 
    text: 'Montagem de Kits de Produtos', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'Kits de produtos permitem que você crie combos promocionais ou conjuntos de itens que são vendidos como uma única unidade (ex: Kit Escritório). O vhsys gerencia a inteligência do estoque: você pode escolher se a baixa ocorre no kit pronto ou se o sistema deve "desmembrar" e baixar cada componente individualmente, garantindo que seu inventário esteja sempre correto.', 
    lesson: 'Crie um novo produto em "Estoque > Produtos" chamado "Kit Upgrade", vá na aba "Estrutura do Produto" e adicione 3 componentes (ex: Placa Mãe, Memória, CPU).',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-cadastrar-kits-de-produtos/'
  },
  { 
    id: 'pi17', 
    text: 'Estoque de Kit: Kit vs Matéria-Prima', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'Você escolhe se a baixa de estoque ocorre no saldo do Kit (produto pai) ou nos componentes individuais (matéria-prima).', 
    lesson: 'No cadastro do Kit em "Estoque > Produtos", alterne a regra de "Movimentação de Estoque" e entenda como isso impacta o saldo dos componentes na venda.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-cadastrar-kits-de-produtos/'
  },
  { 
    id: 'pi18', 
    text: 'Desmembramento de Kit na Venda', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'Desmembrar o kit separa os itens no pedido/nota, permitindo trocar um componente por outro no ato da venda.', 
    lesson: 'Marque a opção "Desmembrar itens do kit no momento da venda" no cadastro do kit em "Estoque > Produtos" e simule a inclusão dele em um novo Pedido.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-cadastrar-kits-de-produtos/'
  },
  { 
    id: 'pi19', 
    text: 'Criação de Listas de Preços', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'Listas de Preços permitem aplicar descontos ou acréscimos em massa para campanhas como Black Friday ou Natal.', 
    lesson: 'Acesse "Vendas > Listas de Preços", crie uma lista chamada "Black Friday" e aplique um desconto de 40% sobre o valor dos produtos.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/lista-de-precos/'
  },
  { 
    id: 'pi20', 
    text: 'Aplicação de Lista no Pedido e PDV', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'A lista de preço não altera o cadastro do produto; ela é selecionada no momento da venda para recalcular os valores.', 
    lesson: 'Inicie um Pedido de Venda em "Vendas > Pedidos de Venda" e alterne entre a "Lista Padrão" e a lista de "Black Friday" para ver o preço unitário mudar automaticamente.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/lista-de-precos/'
  },
  { 
    id: 'pi21', 
    text: 'Importação e Atualização de Listas', 
    level: 'Piloto', 
    aula: 'Aula 02 - Complementos para o cadastro de produtos',
    tip: 'A forma mais eficiente de gerenciar preços é exportar a lista, ajustar os valores na planilha e importar novamente.', 
    lesson: 'Na tela de Listas de Preços em "Vendas > Listas de Preços", localize o botão de "Importar" e identifique como vincular a coluna da planilha à lista correta.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/lista-de-precos/'
  },

  // Módulo: Piloto (Avançado) - Aula 03: PDV - Processos Avançados
  { 
    id: 'pi22', 
    text: 'Gestão de Caixa: Dinheiro vs Cartão', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'Vendas em dinheiro somam no valor em caixa e só baixam para o financeiro no fechamento. Cartões são lançados conforme a operadora.', 
    lesson: 'No "Vendas > PDV", realize uma venda em dinheiro e depois clique em "Fechamento" para ver como o valor em caixa foi atualizado.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 'pi23', 
    text: 'Reforço de Caixa (Aporte)', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'O reforço serve para aumentar o troco disponível no PDV. É possível imprimir um recibo para controle do operador.', 
    lesson: 'No "Vendas > PDV", clique na engrenagem e selecione "Reforço". Simule uma entrada de R$ 200,00 informando o motivo e a senha.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 'pi24', 
    text: 'Sangria de Caixa (Retirada)', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'A sangria retira valores do caixa por segurança (excesso de dinheiro) ou para pagamentos rápidos. É um processo essencial no varejo.', 
    lesson: 'Realize uma "Sangria" no "Vendas > PDV" de R$ 100,00, preencha o motivo e a senha, e verifique o novo saldo disponível no fechamento.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 'pi25', 
    text: 'Fechamento de Caixa', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'O fechamento encerra o turno. Recomendamos zerar o caixa para garantir que nenhum valor fique guardado sem conferência.', 
    lesson: 'Ao final do turno no "Vendas > PDV", acesse "Fechamento", informe o valor total contado no caixa e a senha para encerrar a operação.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 'pi26', 
    text: 'Troca de Mercadoria no PDV', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'O sistema gera um crédito para o cliente. Não é possível trocar por um item de valor superior pagando a diferença no mesmo ato.', 
    lesson: 'Inicie uma "Troca de Mercadoria" no "Vendas > PDV", busque um pedido antigo e selecione o item a ser devolvido para gerar o crédito ao cliente.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/troca-de-mercadorias-no-pdv/'
  },
  { 
    id: 'pi27', 
    text: 'Uso de Crédito de Troca', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'Para usar o crédito, inicie uma nova venda, identifique o cliente e o sistema aplicará o saldo automaticamente no pagamento.', 
    lesson: 'Após gerar um crédito de troca no "Vendas > PDV", inicie uma nova venda para o mesmo cliente e veja o sistema sugerir o uso do saldo de crédito.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/troca-de-mercadorias-no-pdv/'
  },
  { 
    id: 'pi28', 
    text: 'CPF na Nota e Identificação', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'A identificação do cliente no PDV permite emitir a NFC-e com CPF e aplicar descontos ou acréscimos personalizados.', 
    lesson: 'Na tela de pagamento do "Vendas > PDV", utilize o campo "Referenciar Cliente" para buscar um cadastro ou digitar o CPF para a nota.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },
  { 
    id: 'pi29', 
    text: 'Configuração de Balança (Etiquetas)', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'O vhsys não integra com a balança, mas lê a etiqueta impressa por ela. O código do produto no ERP deve ser igual ao da balança.', 
    lesson: 'Acesse "Configurações > Parâmetros > Balança" e identifique onde configurar os dígitos iniciais e a posição do peso no código de barras.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configuracao-de-balanca/'
  },
  { 
    id: 'pi30', 
    text: 'Gestão de Mesas e Comandas', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'Use as "Observações" do PDV para gerenciar mesas ou comandas. O botão "Aguardar" permite atender outros clientes sem perder o pedido.', 
    lesson: 'Adicione um item ao "Vendas > PDV", selecione uma "Mesa" nas observações e clique em "Aguardar". Depois, reabra o pedido em "Vendas em Aberto".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/frente-de-caixa-pdv/'
  },

  // Módulo: Piloto (Avançado) - Aula 04: Emissão de boletos e Conta Integrada
  { 
    id: 'pi31', 
    text: 'Configuração de Boletos com Registro', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'O boleto com registro é um serviço pago que permite emitir cobranças dentro do sistema. Ele depende da configuração correta da conta bancária, incluindo a carteira de cobrança (ex: Cobrança Expressa no Itaú), instruções de pagamento, local de pagamento (que deve seguir padrões rígidos do banco) e regras de juros/multa.', 
    lesson: 'Acesse "Financeiro > Contas Bancárias", edite uma conta e habilite a opção "Gerar Boletos". Defina a carteira bancária e preencha as instruções de pagamento exatamente como solicitado pelo seu banco.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configuracao-de-boletos/'
  },
  { 
    id: 'pi32', 
    text: 'Fluxo de Remessa e Retorno', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'Como o vhsys não é conectado diretamente aos bancos, usamos arquivos para comunicação. A REMESSA é o arquivo que você envia ao banco para registrar os boletos gerados. O RETORNO é o arquivo que o banco te envia para confirmar pagamentos ou entradas confirmadas.', 
    lesson: 'No vhsys em "Financeiro > Contas a Receber", selecione os boletos que deseja registrar e clique em "Mais Ações > Gerar Remessa". Salve o arquivo e entenda que ele deve ser enviado no portal do seu banco.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/remessa-e-retorno-bancario/'
  },
  { 
    id: 'pi33', 
    text: 'Status de Entrada Confirmada', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'Um boleto só é pagável após o banco processar a remessa e devolver um retorno de "Entrada Confirmada". Esse processo pode levar 24h.', 
    lesson: 'No histórico de boletos em "Financeiro > Contas a Receber", identifique onde visualizar o status de retorno enviado pelo banco para confirmar se o título já é pagável.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/remessa-e-retorno-bancario/'
  },
  { 
    id: 'pi34', 
    text: 'Impressão de Carnês', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'O carnê agrupa várias parcelas de um mesmo cliente em um único documento PDF reduzido, facilitando a entrega física.', 
    lesson: 'No "Financeiro > Contas a Receber", selecione múltiplas parcelas de um cliente e localize "Mais Ações > Imprimir Carnê" para visualizar o modelo.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-imprimir-carnes/'
  },
  { 
    id: 'pi35', 
    text: 'Vantagens da Conta Integrada', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'A Conta Integrada vhsys (vhsys Bank) é uma conta digital PJ que vive dentro do seu ERP. Ela elimina a burocracia de exportar arquivos de remessa e retorno bancário, pois as liquidações de boletos e Pix acontecem automaticamente, atualizando seu financeiro em tempo real sem esforço manual.', 
    lesson: 'Acesse o menu "Financeiro > Conta Integrada" no vhsys e explore as abas de Extrato, Pix e TED para entender como gerenciar o dinheiro da empresa sem sair do sistema.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conta-integrada-vhsys/'
  },
  { 
    id: 'pi36', 
    text: 'Tarifas e Planos (Conta Integrada)', 
    level: 'Piloto', 
    aula: 'Aula 03 - Emissão de boletos no vhsys',
    tip: 'No plano Gestão Integrada, a emissão de boletos, Pix e TED é gratuita. No plano Essencial, há cobrança por liquidação.', 
    lesson: 'Dentro da "Financeiro > Conta Integrada", localize a aba de "Tarifas e Preços" para comparar os custos de transação conforme o plano contratado.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/tarifas-conta-integrada/'
  },

  // Módulo: Piloto (Avançado) - Aula 05: Recorrências no Sistema
  { 
    id: 'pi37', 
    text: 'Despesas Recorrentes: Conceito', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Use para pagamentos fixos (aluguel, internet, folha). Diferente do serviço, aqui você controla o que a empresa paga.', 
    lesson: 'Acesse "Financeiro > Despesas Recorrentes" e identifique exemplos de contas que poderiam ser automatizadas na sua empresa.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/despesas-recorrentes/'
  },
  { 
    id: 'pi38', 
    text: 'Configuração e Prévia de Despesas', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Ao configurar, você define início, fim (opcional) e periodicidade. A "Prévia" mostra todos os lançamentos futuros gerados.', 
    lesson: 'Crie uma despesa de "Aluguel" em "Financeiro > Despesas Recorrentes", defina o valor e a periodicidade mensal, e clique em "Gerar Prévia" para conferir os vencimentos do ano.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/despesas-recorrentes/'
  },
  { 
    id: 'pi39', 
    text: 'Regra do Dia Primeiro (Despesas)', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Por padrão, despesas recorrentes só aparecem no Contas a Pagar no dia 1º de cada mês. Você pode antecipar o lançamento manualmente.', 
    lesson: 'Na listagem de despesas recorrentes em "Financeiro > Despesas Recorrentes", localize o botão para "Lançar Conta" e entenda como antecipar um registro para o financeiro hoje.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/despesas-recorrentes/'
  },
  { 
    id: 'pi40', 
    text: 'Edição: Futuro vs Existente', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Ao alterar um valor, o sistema pergunta se a mudança vale apenas para os próximos lançamentos ou se deve atualizar os já criados.', 
    lesson: 'Simule a alteração de valor de uma recorrência em "Financeiro > Despesas Recorrentes" e observe as opções de salvamento para entender o impacto nos registros passados.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/despesas-recorrentes/'
  },
  { 
    id: 'pi41', 
    text: 'Agrupamento de Contas', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Permite unir vários lançamentos em um único pagamento (ex: pagar 3 contas com uma só transferência).', 
    lesson: 'No "Financeiro > Contas a Pagar", selecione 3 contas distintas e utilize a opção "Agrupar Contas" para criar um lançamento unificado.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/agrupamento-de-contas/'
  },
  { 
    id: 'pi42', 
    text: 'Serviços Recorrentes e Cobrança Automática', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Serviços Recorrentes são perfeitos para empresas que trabalham com mensalidades, assinaturas ou contratos de manutenção. Ao configurar uma recorrência, o vhsys assume o trabalho pesado: ele gera as contas a receber e pode até enviar o boleto ou Pix automaticamente para o e-mail do cliente na data programada, garantindo previsibilidade de caixa e reduzindo a inadimplência.', 
    lesson: 'Acesse "Serviços > Serviços Recorrentes", inicie um cadastro e identifique onde ativar o envio automático de cobranças.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/servicos-recorrentes/'
  },
  { 
    id: 'pi43', 
    text: 'Regra de Geração de Fatura', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'No serviço recorrente, o campo "Gerar Fatura" define a antecedência do envio. Se o vencimento é dia 10 e você coloca "5 dias antes", o sistema gerará e enviará o boleto/Pix automaticamente no dia 05. Esta regra é vital para garantir que o cliente receba a cobrança a tempo.', 
    lesson: 'Crie um Serviço Recorrente de teste em "Serviços > Serviços Recorrentes", defina o vencimento para o dia 10 e configure a geração para 5 dias antes. Verifique na listagem a "Geração Prevista" para o dia 05.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/servicos-recorrentes/'
  },
  { 
    id: 'pi44', 
    text: 'Preparação de Documentos (OS e NF)', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'A recorrência prepara a Ordem de Serviço e a Nota Fiscal, mas NÃO as emite automaticamente. O usuário deve finalizar a emissão.', 
    lesson: 'Habilite a geração de OS e NF em um serviço recorrente em "Serviços > Serviços Recorrentes" e localize onde esses rascunhos ficam guardados para emissão posterior.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/servicos-recorrentes/'
  },
  { 
    id: 'pi45', 
    text: 'Prazo de Atualização (24 Horas)', 
    level: 'Piloto', 
    aula: 'Aula 04 - Recorrências no sistema',
    tip: 'Alterações em serviços recorrentes levam até 24h para serem processadas pelo servidor. Evite mudanças de última hora.', 
    lesson: 'Leia sobre o tempo de processamento das recorrências na Central de Ajuda para orientar corretamente o cliente sobre prazos.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/servicos-recorrentes/'
  },

  // Módulo: Piloto (Avançado) - Aula 06: Paliativas, Relatórios e Regras de Negócio
  { 
    id: 'pi46', 
    text: 'Conversão de Unidades (Paliativa)', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'O sistema não converte unidades automaticamente. Use frações na venda (ex: 0,500 para 500ml) ou converta na entrada de mercadoria.', 
    lesson: 'Simule a venda de um produto cadastrado em "Litro" no "Vendas > PDV", mas altere a quantidade para "0,5" para representar 500ml.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conversao-de-unidades/'
  },
  { 
    id: 'pi47', 
    text: 'Unidade Alternativa via Kit', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Para vender em m² ou m³, você pode criar um Kit cuja matéria-prima é o produto principal, definindo a proporção de baixa de estoque.', 
    lesson: 'Crie um Kit "Areia m³" em "Estoque > Produtos" e configure para que cada unidade vendida baixe "0.10" do estoque do produto "Areia Tonelada".',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/como-cadastrar-kits-de-produtos/'
  },
  { 
    id: 'pi48', 
    text: 'Campos Personalizados', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Permitem adicionar informações extras ao cadastro (ex: Nome do Pet, Raça). Útil para nichos específicos como Pet Shops.', 
    lesson: 'Acesse "Configurações > Parâmetros > Cadastros" e crie um campo personalizado chamado "Nome do Pet" para o cadastro de clientes.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/campos-personalizados/'
  },
  { 
    id: 'pi49', 
    text: 'Registro de Ocorrências', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Área para anotar reclamações, sugestões ou históricos de atendimento do cliente. Também mostra vendas e contas em atraso.', 
    lesson: 'No cadastro de um cliente em "Vendas > Clientes", localize a aba "Ocorrências" e simule o registro de um feedback importante sobre um atendimento.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/registro-de-ocorrencias/'
  },
  { 
    id: 'pi50', 
    text: 'Central de Relatórios', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Existem mais de 30 relatórios. Eles consolidam as informações de todos os módulos. A lógica de filtros é similar em todos.', 
    lesson: 'Acesse "Vendas > Relatórios > Pedidos" e utilize os filtros de data e status para gerar uma listagem personalizada.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/relatorios-de-vendas/'
  },
  { 
    id: 'pi51', 
    text: 'Relatórios Financeiros Estratégicos', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'O relatório de Inadimplentes ajuda na cobrança, enquanto o de Categorias mostra a saúde financeira por regime de caixa.', 
    lesson: 'Gere um relatório de "Clientes Inadimplentes" em "Financeiro > Relatórios > Clientes Inadimplentes" e identifique como adicionar colunas extras (ex: telefone) para facilitar a cobrança.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/relatorios-financeiros/'
  },
  { 
    id: 'pi52', 
    text: 'Integração entre Módulos', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Tudo está interligado: um Pedido gera baixa no Estoque e lançamento no Financeiro. Problemas no caixa exigem checar esses vínculos.', 
    lesson: 'Se o saldo do caixa não bate, identifique em "Financeiro > Fluxo de Caixa" se o primeiro passo é checar o Contas a Receber ou o Fluxo de Caixa do financeiro.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/fluxo-de-caixa/'
  },
  { 
    id: 'pi53', 
    text: 'Rejeição da SEFAZ vs Erro de Sistema', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Rejeições (ex: CFOP errado) são retornos da Receita, não falhas do ERP. O sistema valida o preenchimento, mas a regra fiscal é do cliente.', 
    lesson: 'Ao ver uma rejeição de nota em "Vendas > Notas Fiscais", localize o código do erro e veja como o sistema sugere a solução baseada nas regras da SEFAZ.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/rejeicoes-de-notas-fiscais/'
  },
  { 
    id: 'pi54', 
    text: 'Regras de Negócio e Limitações', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Algumas travas são propositais (ex: não pagar diferença na troca do PDV) para garantir a integridade dos fluxos do sistema.', 
    lesson: 'Revise em "Financeiro > Extrato" a regra que vincula o Extrato ao Contas a Pagar/Receber: um lançamento não existe sem o outro no vhsys.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/conciliacao-bancaria/'
  },
  { 
    id: 'pi55', 
    text: 'Obrigatoriedades Fiscais (CSC Token)', 
    level: 'Piloto', 
    aula: 'Aula 05 - Soluções paliativas e erros',
    tip: 'Regras como CSC Token para NFC-e ou dados da empresa na nota são exigências da Receita, não limitações do software.', 
    lesson: 'Verifique em "Configurações > Parâmetros > Nota Fiscal" onde o cliente deve inserir o CSC Token para habilitar a emissão de cupons fiscais.',
    helpUrl: 'https://ajuda.vhsys.com.br/artigo/configuracao-de-nfc-e/'
  }
];
