// 1. Classe Animal
class Animal {
  constructor(nome, som) {
    this.nome = nome;
    this.som = som;
  }

  falar() {
    return `${this.nome} diz: ${this.som}`;
  }
}

function criarAnimal() {
  const nome = document.getElementById("animalNome").value;
  const som = document.getElementById("animalSom").value;

  const animal = new Animal(nome, som);
  exibir(animal.falar());
}

// 2. Classe Veículo
class Veiculo {
  constructor(marca, modelo, velocidadeMaxima) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidadeMaxima = velocidadeMaxima;
  }

  descrever() {
    return `Veículo: ${this.marca} ${this.modelo}, Velocidade Máxima: ${this.velocidadeMaxima} km/h`;
  }
}

function criarVeiculo() {
  const marca = document.getElementById("veiculoMarca").value;
  const modelo = document.getElementById("veiculoModelo").value;
  const velocidade = document.getElementById("veiculoVelocidade").value;

  const carro = new Veiculo(marca, modelo, velocidade);
  exibir(carro.descrever());
}

// 3. Classe Estudante com notas
class Estudante {
  constructor(nome, notas) {
    this.nome = nome;
    this.notas = notas;
  }

  calcularMedia() {
    const total = this.notas.reduce((acc, n) => acc + n, 0);
    return (total / this.notas.length).toFixed(2);
  }
}

function criarEstudante() {
  const nome = document.getElementById("estudanteNome").value;
  const notasStr = document.getElementById("estudanteNotas").value;
  const notas = notasStr.split(",").map(Number);

  const estudante = new Estudante(nome, notas);
  exibir(`Média de ${estudante.nome}: ${estudante.calcularMedia()}`);
}

// 4. Método Estático - Temperatura
class Utilitario {
  static celsiusParaFahrenheit(celsius) {
    return (celsius * 9 / 5 + 32).toFixed(2);
  }
}

function converterTemperatura() {
  const celsius = parseFloat(document.getElementById("temperatura").value);
  const f = Utilitario.celsiusParaFahrenheit(celsius);
  exibir(`${celsius}°C = ${f}°F`);
}

// 5. Classe Jogo com número aleatório
class Jogo {
  static adivinharNumero(palpite) {
    const numero = Math.floor(Math.random() * 10) + 1;
    return palpite === numero
      ? `🎉 Parabéns! Você acertou: ${numero}`
      : `❌ Errou! O número era ${numero}`;
  }
}

function jogar() {
  const palpite = parseInt(document.getElementById("palpiteNumero").value);
  const resultado = Jogo.adivinharNumero(palpite);
  exibir(resultado);
}

// 6. Classe ContaBancaria
class ContaBancaria {
  #saldo;

  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial;
  }

  sacar(valor) {
    if (valor <= this.#saldo) {
      this.#saldo -= valor;
      return `Saque realizado. Novo saldo: R$ ${this.#saldo.toFixed(2)}`;
    } else {
      return `❌ Saldo insuficiente. Saldo atual: R$ ${this.#saldo.toFixed(2)}`;
    }
  }
}

let conta; // variável global

function criarConta() {
  const titular = document.getElementById("contaTitular").value;
  const saldo = parseFloat(document.getElementById("contaSaldo").value);
  conta = new ContaBancaria(titular, saldo);
  exibir(`Conta criada para ${titular} com saldo R$ ${saldo.toFixed(2)}`);
}

function sacarConta() {
  const valor = parseFloat(document.getElementById("contaSaque").value);
  if (!conta) {
    exibir("Por favor, crie uma conta primeiro.");
    return;
  }
  const resultado = conta.sacar(valor);
  exibir(resultado);
}

// Utilitário para exibir mensagens
function exibir(msg) {
  document.getElementById("saida").textContent = msg;
}
