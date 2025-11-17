pipeline {
    agent any

    environment {
        DOCKERHUB_REPO = "sujithway/project-test"
        IMAGE_TAG = "${env.BUILD_NUMBER}"
        EC2_HOST = "3.27.11.7"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${DOCKERHUB_REPO}:${IMAGE_TAG} ."
            }
        }

        stage('Test') {
            steps {
                sh "npm test"
            }
        }

        stage('Login to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-cred', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh """
                        echo $PASS | docker login -u $USER --password-stdin
                    """
                }
            }
        }

        stage('Push Image') {
            steps {
                sh "docker push ${DOCKERHUB_REPO}:${IMAGE_TAG}"
                sh "docker tag ${DOCKERHUB_REPO}:${IMAGE_TAG} ${DOCKERHUB_REPO}:latest"
                sh "docker push ${DOCKERHUB_REPO}:latest"
            }
        }

        stage('Deploy to EC2') {
            steps {
                sshagent(['ec2-ssh-key']) {
                    sh """
                        ssh -o StrictHostKeyChecking=no ubuntu@${EC2_HOST} '
                            docker pull ${DOCKERHUB_REPO}:${IMAGE_TAG} &&
                            docker stop test-project || true &&
                            docker rm test-project || true &&
                            docker run -d --name test-project -p 80:80 ${DOCKERHUB_REPO}:${IMAGE_TAG}
                        '
                    """
                }
            }
        }
    }
}
