import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

const TermsOfServiceScreen = ({ navigation }) => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. Informações Coletadas</Text>
                <Text style={styles.paragraph}>
                    1.1. Informações de cadastro: nome, email e tipo de usuário.
                </Text>
                <Text style={styles.paragraph}>
                    1.2. Dados de uso: interações com o aplicativo,
                    artigos lidos e curtidas.
                </Text>
                <Text style={styles.paragraph}>
                    1.3. Não coletamos informações sensíveis ou dados
                    bancários.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Uso das Informações</Text>
                <Text style={styles.paragraph}>
                    2.1. Personalizar sua experiência no aplicativo.
                </Text>
                <Text style={styles.paragraph}>
                    2.2. Melhorar nossos serviços e conteúdo.
                </Text>
                <Text style={styles.paragraph}>
                    2.3. Enviar notificações relevantes sobre o aplicativo.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. Compartilhamento de Dados</Text>
                <Text style={styles.paragraph}>
                    3.1. Não vendemos ou alugamos suas informações pessoais.
                </Text>
                <Text style={styles.paragraph}>
                    3.2. Podemos compartilhar dados com parceiros de
                    confiança para fins de análise.
                </Text>
                <Text style={styles.paragraph}>
                    3.3. Dados podem ser compartilhados quando exigido por lei.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>4. Segurança dos Dados</Text>
                <Text style={styles.paragraph}>
                    Implementamos medidas de segurança adequadas para
                    proteger suas informações contra acesso não autorizado.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>5. Direitos do Usuário</Text>
                <Text style={styles.paragraph}>
                    5.1. Acessar e corrigir suas informações pessoais.
                </Text>
                <Text style={styles.paragraph}>
                    5.2. Solicitar a exclusão de sua conta e dados.
                </Text>
                <Text style={styles.paragraph}>
                    5.3. Revogar seu consentimento a qualquer momento.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>6. Retenção de Dados</Text>
                <Text style={styles.paragraph}>
                    Mantemos seus dados pelo tempo necessário para
                    fornecer nossos serviços ou conforme exigido por lei.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>7. Cookies</Text>
                <Text style={styles.paragraph}>
                    Não utilizamos cookies em nosso aplicativo móvel.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>8. Alterações na Política</Text>
                <Text style={styles.paragraph}>
                    Esta política pode ser atualizada periodicamente.
                    Recomendamos que você a revise regularmente.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>9. Contato</Text>
                <Text style={styles.paragraph}>
                    Para questões sobre privacidade, entre em contato pelo
                    email: suporte.jornalprimeiramente@gmail.com
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontFamily: 'Lalezar_400Regular',
        color: '#333',
        marginBottom: 8,
    },
    paragraph: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        color: '#555',
        lineHeight: 22,
        marginBottom: 8,
    },
});

export default TermsOfServiceScreen;