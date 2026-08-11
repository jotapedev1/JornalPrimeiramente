import React, {useState} from 'react';
import {
    View,
    Text,
    StyleSheet, TouchableOpacity, ScrollView, Image, Linking, Alert
} from 'react-native';
import Ionicons from "@react-native-vector-icons/ionicons";

const AboutScreen = ({navigation}) => {
    const version = "1.0.0";
    const buildNumber = "1";

    const handleSocialPress = (url) => {
        Linking.openURL(url)
            .catch(() => Alert.alert('Erro', 'Não foi possível abrir o link'));
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    source={require('../../../assets/imgs/logo_jornal.jpg')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.appName}>Jornal Primeiramente</Text>
                <Text style={styles.version}>
                    Versão {version} (build {buildNumber})
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Nossa História</Text>
                <Text style={styles.paragraph}>
                    O Jornal Primeiramente nasceu com o objetivo de
                    democratizar o acesso à informação dentro da comunidade
                    escolar. Nosso compromisso é oferecer conteúdo de
                    qualidade, relevante e acessível a todos.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Nossa Missão</Text>
                <Text style={styles.paragraph}>
                    Proporcionar uma plataforma educacional que incentive
                    a leitura, o pensamento crítico e a expressão criativa
                    dos alunos, professores e comunidade escolar.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Equipe</Text>
                <View style={styles.teamMember}>
                    <Text style={styles.teamName}>Cauã Queiroz dos Santos</Text>
                    <Text style={styles.teamRole}>Desenvolvedor</Text>
                </View>
                <View style={styles.teamMember}>
                    <Text style={styles.teamName}>João Pedro da Penha Santos</Text>
                    <Text style={styles.teamRole}>Desenvolvedor</Text>
                </View>
                <View style={styles.teamMember}>
                    <Text style={styles.teamName}>Professores</Text>
                    <Text style={styles.teamRole}>Curadoria de Conteúdo</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}><Ionicons name="link" size={15}/> Links Úteis</Text>
                <TouchableOpacity
                    style={styles.linkButton}
                    onPress={() => handleSocialPress('https://instagram.com/jornalprimeiramente')}
                >
                    <Text style={styles.linkText}><Ionicons name="camera-outline" size={15}/> Instagram</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.linkButton}
                    onPress={() => handleSocialPress('mailto:admin.jornalprimeiramente@gmail.com')}
                >
                    <Text style={styles.linkText}><Ionicons name="mail-outline" size={15}/>️ Email</Text>
                </TouchableOpacity>
            </View>

            <View style={[styles.section, {paddingBottom: 30}]}>
                <Text style={styles.sectionTitle}><Ionicons name="build-outline" size={15}/> Tecnologias Utilizadas</Text>
                <Text style={styles.bullet}>• React Native / Expo (Front-end)</Text>
                <Text style={styles.bullet}>• Spring Boot (Back-end)</Text>
                <Text style={styles.bullet}>• PostgreSQL (DB)</Text>
                <Text style={styles.bullet}>• JWT (Autenticação)</Text>
            </View>
        </ScrollView>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 30,
        paddingVertical: 20,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 10,
    },
    appName: {
        fontSize: 24,
        fontFamily: 'Lalezar_400Regular',
        color: '#333',
    },
    version: {
        fontSize: 14,
        color: '#999',
        fontFamily: 'Inter-Regular',
        marginTop: 4,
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
    teamMember: {
        marginBottom: 8,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    teamName: {
        fontSize: 16,
        fontFamily: 'Inter-Bold',
        color: '#333',
    },
    teamRole: {
        fontSize: 14,
        color: '#666',
        fontFamily: 'Inter-Regular',
        marginTop: 2,
    },
    bullet: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        color: '#555',
        lineHeight: 24,
        paddingLeft: 8,
    },
    linkButton: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    linkText: {
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        color: '#0093ff',
    },
});


export default AboutScreen;