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
                // 如果你的 Jenkins 节点上 Maven 命令可用，直接用 sh（Windows 用 bat）
                sh 'mvn clean package -Dmaven.test.skip=true'
            }
        }

        stage('运行单元测试') {
            steps {
                echo '运行单元测试...'
                sh 'mvn test'
            }
            post {
                always {
                    // 收集测试报告
                    junit '**/target/surefire-reports/*.xml'
                }
            }
        }

        stage('部署示例') {
            steps {
                echo '这里可以后续添加部署步骤，例如复制 jar 包到服务器'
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