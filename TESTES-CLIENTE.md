# 📋 Lista de Tarefas de Teste — Cliente

> **Site:** https://siteturismo.vercel.app
> **Área administrativa:** https://siteturismo.vercel.app/admin/
> **Versão:** dez/2026 · Desenvolvido por JEFF CORP

---

## 🌐 SITE PÚBLICO

### Aparência
- [ ] Abrir no computador e no celular (celular deve ficar bonito, sem cortes)
- [ ] Navegar pelos menus: Destinos, Frota, Conforto, Como funciona, Dúvidas
- [ ] Verificar se o nome **FANTURISMO** e os botões do topo aparecem certos
- [ ] Conferir o rodapé: telefones, CNPJ 34.913.352/0001-50 e crédito "Desenvolvido por JEFF CORP"

### Botões de WhatsApp
- [ ] Clicar na bolinha verde **clara** → deve abrir WhatsApp do (11) 98372-1501
- [ ] Clicar na bolinha verde **escura** → deve abrir WhatsApp do (11) 97777-1497
- [ ] Clicar no telefone do topo → também deve abrir WhatsApp
- [ ] Testar pelo celular mesmo (abre o app com mensagem pronta)

### Formulário de orçamento
- [ ] Preencher origem, destino, data e passageiros → clicar em "Solicitar orçamento"
- [ ] Deve aparecer a mensagem ✅ de confirmação

### Área administrativa
- [ ] Clicar em "🔒 Área administrativa" (topo e rodapé) → deve abrir o sistema

---

## 🔒 SISTEMA ADMIN

### Dashboard
- [ ] Os 4 indicadores devem aparecer com valores (lucro, custo/km, receita, alertas)
- [ ] Trocar o filtro **Mensal ↔ Semanal** → os números devem mudar
- [ ] Gráfico de lucro por veículo deve atualizar

### Cadastro de viagem (teste de cálculo)
- [ ] Preencher veículo, motorista, datas, km inicial e final, marcar "hodômetro verificado"
- [ ] **Teste urbano:** 60 km → deve classificar como *Urbana SP* e usar diária fixa (~R$ 1.350)
- [ ] **Teste interestadual:** 400 km → deve classificar como *Interestadual* (400 × R$ 8,75 = R$ 3.500)
- [ ] Conferir se o **lucro líquido** bate (sem extras): 400 km ÷ 4,5 = 88,9 L diesel × R$ 6,09 ≈ R$ 541 **+ custo do km** 400 × R$ 1,10 = R$ 440 → lucro ≈ **R$ 2.519**
- [ ] Preencher **custo do km rodado** (padrão R$ 1,10/km), **despesa com alimentação** e **custo do motorista** → os valores devem ser subtraídos do lucro em tempo real
- [ ] Conferir a caixa preta de cálculo: Distância, Diesel, Custo diesel, **Km + extras**, Receita e Lucro líquido
- [ ] Tentar salvar **sem** preencher algo obrigatório → deve dar erro em vermelho
- [ ] Tentar salvar com km final menor que o inicial → deve dar erro
- [ ] Após salvar, a viagem deve aparecer no histórico e o km do veículo deve atualizar

### Manutenção
- [ ] Ver as barras de progresso (óleo, revisão, pneus) por veículo
- [ ] Alertas amarelos/vermelhos devem aparecer quando a km estiver próxima/vencida

### Relatórios
- [ ] Conferir faturamento, custos e margem por veículo
- [ ] Conferir a tabela **"Custos operacionais"**: diesel, custo do km rodado, alimentação, motorista e pedágios
- [ ] **Exportar Excel** → deve baixar um arquivo `.csv` (abre no Excel) com as colunas de custo
- [ ] **Exportar PDF** → deve abrir a janela de impressão (salvar em PDF)

### Persistência
- [ ] Cadastre 1 viagem, **feche o navegador e abra de novo** → a viagem deve continuar lá

---

## ⚠️ Limitação atual (explicar ao cliente)

Hoje os dados ficam **salvos no navegador de quem cadastrou** — se trocar de computador/celular, não sincroniza. Isso muda na **versão com Firebase (banco na nuvem + login)**, que é o próximo passo do projeto.

---

## ✅ Resultado do teste

| Item | Data | Aprovado? | Observação |
|---|---|---|---|
| Site público |  | ☐ Sim / ☐ Não |  |
| WhatsApp |  | ☐ Sim / ☐ Não |  |
| Cadastro de viagem |  | ☐ Sim / ☐ Não |  |
| Cálculos financeiros |  | ☐ Sim / ☐ Não |  |
| Manutenção |  | ☐ Sim / ☐ Não |  |
| Relatórios/Exportação |  | ☐ Sim / ☐ Não |  |

**Cliente:** ____________________________ **Data:** ____/____/______
