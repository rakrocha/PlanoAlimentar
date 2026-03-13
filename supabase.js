// Usa a lib já carregada via CDN

const SUPABASE_URL = "https://fhospuvmxsbbhkuizjbv.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZob3NwdXZteHNiYmhrdWl6amJ2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MzQwODIxNiwiZXhwIjoyMDg4OTg0MjE2fQ.J3WUhFIgAp5l7gj5yFAlXxv6vjNMXmHIlW93sqAL8oc";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Consulta refeição
async function getMeal(data, tipo) {
  const { data: meal, error } = await client
    .from("meals")
    .select("*")
    .eq("data", data)       // coluna minúscula
    .eq("tipo", tipo)       // coluna minúscula
    .maybeSingle();         // retorna null se não existir

  if (error) {
    console.error("Erro ao consultar:", error.message);
    return null;
  }
  return meal;
}

// Atualiza ou insere várias refeições
async function updateMeals(refeicoes) {
  // Filtra apenas as refeições com descricao não vazia
  const refeicoesValidas = refeicoes.filter(r => r.descricao && r.descricao.trim() !== "");

  if (refeicoesValidas.length === 0) {
    console.log("Nenhuma refeição preenchida para salvar.");
    return;
  }

  const { error } = await client
    .from("meals")
    .upsert(refeicoesValidas);

  if (error) {
    alert("Erro ao salvar: " + error.message);
  } else {
    alert("Refeições preenchidas foram salvas com sucesso!");
  }
}


// Expor para o HTML
window.getMeal = getMeal;
window.updateMeals = updateMeals;