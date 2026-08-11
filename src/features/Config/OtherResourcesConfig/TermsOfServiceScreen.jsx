import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {Link} from "@react-navigation/native";

const TermsOfServiceScreen = ({ navigation }) => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. Aceitação dos Termos</Text>
                <Text style={styles.paragraph}>
                    Ao utilizar o aplicativo Jornal Primeiramente, você concorda
                    com estes Termos de Uso. Se você não concordar, por favor,
                    não utilize o aplicativo.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Descrição do Serviço</Text>
                <Text style={styles.paragraph}>
                    O Jornal Primeiramente é um aplicativo educacional que
                    permite a visualização de conteúdos jornalísticos,
                    edições, artigos e avisos relacionados à comunidade escolar.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. Contas de Usuário</Text>
                <Text style={styles.paragraph}>
                    3.1. Para acessar determinados recursos, você precisará
                    criar uma conta.
                </Text>
                <Text style={styles.paragraph}>
                    3.2. Você é responsável por manter a confidencialidade
                    de sua senha.
                </Text>
                <Text style={styles.paragraph}>
                    3.3. Você é responsável por todas as atividades que
                    ocorrem em sua conta.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>4. Conduta do Usuário</Text>
                <Text style={styles.paragraph}>
                    4.1. Você concorda em usar o aplicativo apenas para fins legais.
                </Text>
                <Text style={styles.paragraph}>
                    4.2. Não é permitido publicar conteúdo ofensivo,
                    difamatório ou ilegal.
                </Text>
                <Text style={styles.paragraph}>
                    4.3. Respeite os direitos de propriedade intelectual
                    de terceiros.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>5. Propriedade Intelectual</Text>
                <Text style={styles.paragraph}>
                    Todo o conteúdo presente no aplicativo, incluindo textos,
                    imagens, logos e design, é propriedade do Jornal Primeiramente
                    e está protegido por leis de direitos autorais.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>6. Limitação de Responsabilidade</Text>
                <Text style={styles.paragraph}>
                    O Jornal Primeiramente não se responsabiliza por danos
                    diretos ou indiretos decorrentes do uso do aplicativo.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>7. Modificações dos Termos</Text>
                <Text style={styles.paragraph}>
                    Reservamo-nos o direito de modificar estes termos a
                    qualquer momento. As alterações entrarão em vigor
                    imediatamente após sua publicação.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>8. Lei Aplicável</Text>
                <Text style={styles.paragraph}>
                    Estes termos são regidos pelas leis da República
                    Federativa do Brasil.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>9. Contato</Text>
                <Text style={styles.paragraph}>
                    Para dúvidas sobre estes termos, entre em contato pelo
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