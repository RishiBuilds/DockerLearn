import type { Question } from '@/types'

export const quizQuestions: Record<string, Question[]> = {
  'module-01-intro': [
    {
      id: 'q1-1',
      type: 'multiple_choice',
      question: 'What is the main advantage of containers over VMs?',
      options: [
        'Better security',
        'Lighter weight and faster startup',
        'Easier to backup',
        'More isolation'
      ],
      correctAnswer: 'Lighter weight and faster startup',
      explanation: 'Containers share the host OS kernel, making them much lighter and faster to start compared to VMs which include a full guest OS.'
    },
    {
      id: 'q1-2',
      type: 'multiple_choice',
      question: 'What does Docker provide?',
      options: [
        'Virtual machines',
        'Operating systems',
        'Container runtime and tooling',
        'Cloud hosting'
      ],
      correctAnswer: 'Container runtime and tooling',
      explanation: 'Docker provides the container runtime (Docker Engine) and tools to build, run, and manage containers.'
    },
    {
      id: 'q1-3',
      type: 'true_false',
      question: 'Containers share the host OS kernel.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'True. Containers share the host OS kernel, which is why they are lightweight compared to VMs that have their own kernel.'
    },
    {
      id: 'q1-4',
      type: 'multiple_choice',
      question: 'Which Linux kernel feature provides process isolation for containers?',
      options: [
        'Systemd',
        'Namespaces',
        'GRUB',
        'SELinux'
      ],
      correctAnswer: 'Namespaces',
      explanation: 'Linux namespaces provide process isolation by creating separate views of the system for each container.'
    },
    {
      id: 'q1-5',
      type: 'multiple_choice',
      question: 'What problem does Docker solve?',
      options: [
        'Slow internet connections',
        '"It works on my machine" problems',
        'Hardware failures',
        'Database optimization'
      ],
      correctAnswer: '"It works on my machine" problems',
      explanation: 'Docker packages applications with all dependencies, ensuring consistent environments across different machines.'
    }
  ],
  'module-02-images': [
    {
      id: 'q2-1',
      type: 'multiple_choice',
      question: 'What is a Docker image layer?',
      options: [
        'A backup of container data',
        'A read-only filesystem change',
        'A network configuration',
        'A running container'
      ],
      correctAnswer: 'A read-only filesystem change',
      explanation: 'Each layer in a Docker image represents a read-only filesystem change created by a Dockerfile instruction.'
    },
    {
      id: 'q2-2',
      type: 'multiple_choice',
      question: 'Which Dockerfile instruction sets the base image?',
      options: [
        'BASE',
        'FROM',
        'IMAGE',
        'START'
      ],
      correctAnswer: 'FROM',
      explanation: 'The FROM instruction specifies the base image to use for building the new image.'
    },
    {
      id: 'q2-3',
      type: 'true_false',
      question: 'Docker image layers are cached to speed up builds.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'True. Docker caches layers and reuses them when possible, significantly speeding up subsequent builds.'
    },
    {
      id: 'q2-4',
      type: 'multiple_choice',
      question: 'What is Docker Hub?',
      options: [
        'A container orchestration tool',
        'A public Docker image registry',
        'A monitoring service',
        'A CI/CD platform'
      ],
      correctAnswer: 'A public Docker image registry',
      explanation: 'Docker Hub is the default public registry where Docker images can be stored, shared, and downloaded.'
    },
    {
      id: 'q2-5',
      type: 'multiple_choice',
      question: 'Which instruction copies files from host to image?',
      options: [
        'MOVE',
        'ADD',
        'COPY',
        'TRANSFER'
      ],
      correctAnswer: 'COPY',
      explanation: 'The COPY instruction copies files from the build context (host) into the Docker image.'
    }
  ],
  'module-03-containers': [
    {
      id: 'q3-1',
      type: 'multiple_choice',
      question: 'What flag runs a container in detached mode?',
      options: [
        '-b',
        '-d',
        '-r',
        '-t'
      ],
      correctAnswer: '-d',
      explanation: 'The -d (or --detach) flag runs the container in the background, detached from the terminal.'
    },
    {
      id: 'q3-2',
      type: 'multiple_choice',
      question: 'What is the format for port mapping?',
      options: [
        'containerPort:hostPort',
        'hostPort:containerPort',
        'port:port',
        'internal:external'
      ],
      correctAnswer: 'hostPort:containerPort',
      explanation: 'Port mapping uses the format hostPort:containerPort, e.g., -p 8080:80 maps host port 8080 to container port 80.'
    },
    {
      id: 'q3-3',
      type: 'true_false',
      question: 'You must stop a container before removing it.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'True. A running container cannot be removed unless you use the -f (force) flag with docker rm.'
    },
    {
      id: 'q3-4',
      type: 'multiple_choice',
      question: 'Which command shows running containers?',
      options: [
        'docker list',
        'docker show',
        'docker ps',
        'docker containers'
      ],
      correctAnswer: 'docker ps',
      explanation: 'docker ps lists running containers. Use docker ps -a to see all containers including stopped ones.'
    },
    {
      id: 'q3-5',
      type: 'multiple_choice',
      question: 'How do you execute a command inside a running container?',
      options: [
        'docker run cmd',
        'docker execute',
        'docker exec',
        'docker cmd'
      ],
      correctAnswer: 'docker exec',
      explanation: 'docker exec runs a command inside an already running container, e.g., docker exec -it container_name bash'
    }
  ],
  'module-04-compose': [
    {
      id: 'q4-1',
      type: 'multiple_choice',
      question: 'What file does Docker Compose use by default?',
      options: [
        'docker-compose.yaml',
        'compose.yml',
        'docker-compose.yml',
        'All of the above'
      ],
      correctAnswer: 'All of the above',
      explanation: 'Docker Compose looks for docker-compose.yml, docker-compose.yaml, or compose.yml by default.'
    },
    {
      id: 'q4-2',
      type: 'multiple_choice',
      question: 'Which command starts all services in Docker Compose?',
      options: [
        'docker-compose start',
        'docker-compose run',
        'docker-compose up',
        'docker-compose begin'
      ],
      correctAnswer: 'docker-compose up',
      explanation: 'docker-compose up creates and starts all services defined in the docker-compose.yml file.'
    },
    {
      id: 'q4-3',
      type: 'true_false',
      question: 'Docker Compose automatically creates a network for services to communicate.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'True. Compose creates a default network so services can communicate using their service names as hostnames.'
    },
    {
      id: 'q4-4',
      type: 'multiple_choice',
      question: 'What does the depends_on option do?',
      options: [
        'Ensures services start in order',
        'Creates a dependency graph',
        'Links containers together',
        'Mounts volumes'
      ],
      correctAnswer: 'Ensures services start in order',
      explanation: 'depends_on ensures that services start in the specified order, though it does not wait for services to be ready.'
    },
    {
      id: 'q4-5',
      type: 'multiple_choice',
      question: 'How do you stop and remove all Compose services?',
      options: [
        'docker-compose stop',
        'docker-compose down',
        'docker-compose remove',
        'docker-compose kill'
      ],
      correctAnswer: 'docker-compose down',
      explanation: 'docker-compose down stops and removes containers, networks, and optionally volumes created by docker-compose up.'
    }
  ],
  'module-05-volumes-networking': [
    {
      id: 'q5-1',
      type: 'multiple_choice',
      question: 'What happens to container data when a container is removed?',
      options: [
        'It is automatically backed up',
        'It is lost unless using volumes',
        'It persists in the image',
        'It is moved to a temporary folder'
      ],
      correctAnswer: 'It is lost unless using volumes',
      explanation: 'Container data is ephemeral and lost when the container is removed unless persisted using volumes.'
    },
    {
      id: 'q5-2',
      type: 'multiple_choice',
      question: 'Which is the default Docker network driver?',
      options: [
        'host',
        'bridge',
        'overlay',
        'macvlan'
      ],
      correctAnswer: 'bridge',
      explanation: 'bridge is the default network driver that creates a private internal network on the host.'
    },
    {
      id: 'q5-3',
      type: 'true_false',
      question: 'Containers on the same network can communicate using container names as hostnames.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'True. Docker provides DNS resolution so containers can reach each other using their names as hostnames.'
    },
    {
      id: 'q5-4',
      type: 'multiple_choice',
      question: 'What is a bind mount?',
      options: [
        'A type of network connection',
        'A link between two containers',
        'A mount that links a host path to a container path',
        'A backup mechanism'
      ],
      correctAnswer: 'A mount that links a host path to a container path',
      explanation: 'Bind mounts link a specific host directory or file to a container path, allowing direct access to host filesystem.'
    },
    {
      id: 'q5-5',
      type: 'multiple_choice',
      question: 'Which flag creates a named volume in docker run?',
      options: [
        '-m',
        '-v',
        '--mount',
        'Both -v and --mount'
      ],
      correctAnswer: 'Both -v and --mount',
      explanation: 'Both -v and --mount can be used to create volumes. --mount is the newer, more explicit syntax.'
    }
  ]
}

export const getQuizForModule = (moduleId: string): Question[] => {
  return quizQuestions[moduleId] || []
}
