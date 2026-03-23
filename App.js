import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';

export default function App() {
  // 1. Dados para o laço de repetição (Simulando uma base de dados)
  const usuarios = [
    { nome: 'Amy Farha', cargo: 'Vice President' },
    { nome: 'Chris Jackson', cargo: 'Vice Chairman' },
    { nome: 'Amanda Martin', cargo: 'CEO' },
    { nome: 'Christy Thomas', cargo: 'Lead Developer' },
    { nome: 'Melissa Jones', cargo: 'CTO' },
  ];

  // 2. Variável para armazenar os elementos gerados pelo laço
  let listaUsuarios = [];
  let i = 0;

  // 3. Execução do laço WHILE para criar a lista dinamicamente
  while (i < usuarios.length) {
    listaUsuarios.push(
      <View key={i} style={styles.itemUsuario}>
        {/* Placeholder para a foto de perfil (pode ser substituído por <Image />) */}
        <View style={styles.avatarPlaceholder}>
            <Text style={{color: '#999'}}>👤</Text>
        </View> 
        <View style={styles.infoUsuario}>
          <Text style={styles.nomeUsuario}>{usuarios[i].nome}</Text>
          <Text style={styles.cargoUsuario}>{usuarios[i].cargo}</Text>
        </View>
        <Text style={styles.seta}>{'>'}</Text>
      </View>
    );
    i++;
  }

  return (
    <SafeAreaView style={styles.container}>
      
      {/* CABEÇALHO (Logo centralizada) */}
      <View style={styles.header}>
        <Text style={styles.logoTexto}>REACT NATIVE ELEMENTS</Text>
      </View>

      {/* ÁREA DE CONTEÚDO COM SCROLL */}
      <ScrollView style={styles.scroll}>
        
        {/* Itens Estáticos Superiores */}
        <View style={styles.itemMenu}>
            <Text style={styles.textoMenu}>Appointments</Text>
            <Text style={styles.seta}>{'>'}</Text>
        </View>
        <View style={styles.itemMenu}>
            <Text style={styles.textoMenu}>Trips</Text>
            <Text style={styles.seta}>{'>'}</Text>
        </View>
        <View style={styles.itemMenu}>
            <Text style={styles.textoMenu}>Passwords</Text>
            <Text style={styles.seta}>{'>'}</Text>
        </View>
        <View style={styles.itemMenu}>
            <Text style={styles.textoMenu}>Pitches</Text>
            <Text style={styles.seta}>{'>'}</Text>
        </View>
        <View style={styles.itemMenu}>
            <Text style={styles.textoMenu}>Updates</Text>
            <Text style={styles.seta}>{'>'}</Text>
        </View>
        
        {/* Espaçador cinza entre seções (opcional) */}
        <View style={{height: 20, backgroundColor: '#f4f4f4'}} />

        {/* Renderização da Lista Dinâmica gerada pelo WHILE */}
        {listaUsuarios}

      </ScrollView>

      {/* TAB NAVIGATION (Ícones representados por imagens locais) */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem}>
            <Image source={require('./assets/img/fogo.jpg')} style={styles.iconTab} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem}>
            <Image source={require('./assets/img/dispositivo.png')} style={styles.iconTab} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem}>
            <Image source={require('./assets/img/perfil.avif')} style={styles.iconTab} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem}>
            <Image source={require('./assets/img/dinheiro.png')} style={styles.iconTab} />
        </TouchableOpacity>
        
        {/* Botão Ativo (Simulando a aba 'MORE') */}
        <TouchableOpacity style={styles.tabItem}>
           <Image 
                source={require('./assets/img/mais.png')} 
                style={[styles.iconTab, {tintColor: '#2089dc'}]} 
            />
           <Text style={styles.labelAtivo}>MORE</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  header: { 
    height: 70, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee',
    backgroundColor: '#f8f8f8'
  },
  logoTexto: { 
    fontWeight: 'bold', 
    color: '#444', 
    fontSize: 14,
    letterSpacing: 1
  },
  scroll: { 
    flex: 1 
  },
  itemMenu: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 18, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f0f0f0' 
  },
  textoMenu: { 
    fontSize: 16, 
    color: '#444' 
  },
  itemUsuario: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f0f0f0' 
  },
  avatarPlaceholder: { 
    width: 45, 
    height: 45, 
    borderRadius: 22.5, 
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center'
  },
  infoUsuario: { 
    flex: 1, 
    marginLeft: 15 
  },
  nomeUsuario: { 
    fontSize: 16, 
    fontWeight: '600',
    color: '#333'
  },
  cargoUsuario: { 
    fontSize: 13, 
    color: '#999',
    marginTop: 2
  },
  seta: { 
    color: '#d1d1d1', 
    fontSize: 20 
  },
  // Barra de Navegação Inferior
  tabBar: { 
    flexDirection: 'row', 
    height: 75, 
    borderTopWidth: 1, 
    borderTopColor: '#eee', 
    justifyContent: 'space-around', 
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingBottom: 10
  },
  tabItem: { 
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconTab: { 
    width: 26, 
    height: 26, 
    resizeMode: 'contain',
    tintColor: '#888' // Cor padrão dos ícones inativos
  },
  labelAtivo: { 
    fontSize: 10, 
    color: '#2089dc', 
    fontWeight: 'bold',
    marginTop: 4
  }
});