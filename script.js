function voltarParaInicio() {
            document.getElementById('tela-detalhes').classList.remove('tela-ativa');
            document.getElementById('tela-principal').classList.add('tela-ativa');
        }

        const conselhostecnicos = [
            "Mantenha o arco de desinfecção de veículos sempre ativo na entrada da granja.",
            "Troque a água dos niples regularmente para evitar a formação de biofilme.",
            "Controle rigorosamente a umidade e compactação da cama do galpão.",
            "A vacinação em dia previne quebras severas e protege o plantel regional."
        ];

        document.getElementById('btn-conselho').addEventListener('click', function() {
            const indiceAleatorio = Math.floor(Math.random() * conselhostecnicos.length);
            alert("🚨 ALERTA TÉCNICO: " + conselhostecnicos[indiceAleatorio]);
        });