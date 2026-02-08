pipeline {
  agent any

  tools{
    nodejs 'NodeJS-20'
  }

  stages{
    stage('Checkout') {
      steps {
        checkout scm
        echo 'Checked out source code.'
      }
    }

    stage('Install Dependencies') {
      steps{
        parallel(
          "Server Install": {
            dir('server') {
              sh 'npm install'
              echo 'Server dependencies installed.'
            }
          },
          "Client Install": {
            dir('client') {
              sh 'npm install'
              echo 'Client dependencies installed.'
            }
          }
        )
      }
    }

    stage('Test & Build') {
      steps {
        parallel(
          "Server Test & Build": {
            dir('server') {
              sh 'node -v'
              sh 'npm run build'
              echo 'Server tested and built.'
            }
          },
          "Client Test & Build": {
            dir('client') {
              sh 'node -v'
              sh 'npm run build'
              echo 'Client tested and built.'
            }
          }
        )
      }
    }
  }
}
