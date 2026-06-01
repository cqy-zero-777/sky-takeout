pipeline {
    agent any

    stages {
        stage('拉取代码') {
            steps {
                checkout scm
                echo '代码拉取完成'
            }
        }

        stage('编译打包') {
            steps {
                echo '开始 Maven 打包...'
                bat 'mvn clean package -Dmaven.test.skip=true'
            }
        }

        stage('运行单元测试') {
            steps {
                echo '运行单元测试...'
                bat 'mvn test'
            }
            post {
                always {
                    junit '**/target/surefire-reports/*.xml'
                }
            }
        }

        stage('部署示例') {
            steps {
                echo '这里可以后续添加部署步骤'
            }
        }
    }

    post {
        always {
            echo '构建结束（无论成功或失败）'
        }
        success {
            echo '恭喜，构建成功！'
        }
        failure {
            echo '构建失败，请检查日志。'
        }
    }
}