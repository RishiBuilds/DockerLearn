import type { Exercise } from '@/types'

export const exercises: Exercise[] = [
  {
    id: 'exercise-01-first-container',
    moduleId: 'module-03-containers',
    title: 'Your First Container',
    objective: 'Learn to pull images, run containers with port mapping, and manage container lifecycle.',
    steps: [
      {
        id: 'step-1-pull',
        order: 1,
        instruction: 'Pull the nginx:latest image from Docker Hub',
        expectedCommand: 'docker pull nginx:latest',
        expectedOutput: 'Using default tag: latest\nlatest: Pulling from library/nginx\nStatus: Downloaded newer image for nginx:latest',
        hint: 'Use the docker pull command followed by the image name and tag'
      },
      {
        id: 'step-2-run',
        order: 2,
        instruction: 'Run an nginx container in detached mode, mapping port 8080 on host to port 80 in container, and name it "my-nginx"',
        expectedCommand: 'docker run -d -p 8080:80 --name my-nginx nginx:latest',
        expectedOutput: 'a1b2c3d4e5f6',
        hint: 'Use docker run with -d for detached mode, -p for port mapping, and --name to specify the container name'
      },
      {
        id: 'step-3-verify',
        order: 3,
        instruction: 'List running containers to verify nginx is running',
        expectedCommand: 'docker ps',
        expectedOutput: 'CONTAINER ID   IMAGE          STATUS         PORTS                  NAMES\na1b2c3d4e5f6   nginx:latest   Up 2 minutes   0.0.0.0:8080->80/tcp   my-nginx',
        hint: 'Use docker ps to see running containers'
      },
      {
        id: 'step-4-stop',
        order: 4,
        instruction: 'Stop the my-nginx container',
        expectedCommand: 'docker stop my-nginx',
        expectedOutput: 'my-nginx',
        hint: 'Use docker stop followed by the container name'
      },
      {
        id: 'step-5-remove',
        order: 5,
        instruction: 'Remove the stopped my-nginx container',
        expectedCommand: 'docker rm my-nginx',
        expectedOutput: 'my-nginx',
        hint: 'Use docker rm followed by the container name'
      }
    ],
    hints: [
      'Remember to use -d for running containers in the background',
      'Port mapping format is always hostPort:containerPort',
      'You must stop a container before removing it (unless using -f flag)'
    ],
    commonErrors: [
      {
        errorPattern: 'port is already allocated',
        explanation: 'Another service is using port 8080 on your host',
        solution: 'Use a different host port, e.g., -p 8081:80'
      },
      {
        errorPattern: 'container name is already in use',
        explanation: 'A container with that name already exists',
        solution: 'Remove the existing container first with docker rm, or use a different name'
      }
    ],
    validation: [
      { type: 'command', criteria: 'docker pull nginx', errorMessage: 'You need to pull the nginx image first' },
      { type: 'command', criteria: 'docker run', errorMessage: 'Run the container with proper port mapping' },
      { type: 'command', criteria: 'docker ps', errorMessage: 'Verify the container is running' },
      { type: 'command', criteria: 'docker stop', errorMessage: 'Stop the container before removing' },
      { type: 'command', criteria: 'docker rm', errorMessage: 'Remove the container to complete the exercise' }
    ]
  },
  {
    id: 'exercise-02-build-image',
    moduleId: 'module-02-images',
    title: 'Build Your Own Image',
    objective: 'Create a Dockerfile, build a custom image, and understand image tagging.',
    steps: [
      {
        id: 'step-1-dockerfile',
        order: 1,
        instruction: 'Create a Dockerfile (simulated). The Dockerfile should use node:18-alpine as base, set /app as working directory, copy package files, run npm install, copy source code, expose port 3000, and set the command to "node server.js"',
        expectedCommand: 'docker build',
        expectedOutput: 'Dockerfile content validated',
        hint: 'The Dockerfile uses instructions: FROM, WORKDIR, COPY, RUN, EXPOSE, and CMD'
      },
      {
        id: 'step-2-build',
        order: 2,
        instruction: 'Build the Docker image with tag "my-node-app:latest"',
        expectedCommand: 'docker build -t my-node-app:latest .',
        expectedOutput: 'Successfully built a1b2c3d4e5f6\nSuccessfully tagged my-node-app:latest',
        hint: 'Use docker build with -t flag to tag the image, and . for the current directory'
      },
      {
        id: 'step-3-verify',
        order: 3,
        instruction: 'List Docker images to verify your image was created',
        expectedCommand: 'docker images',
        expectedOutput: 'REPOSITORY     TAG       IMAGE ID       CREATED          SIZE\nmy-node-app    latest    a1b2c3d4e5f6   2 minutes ago    125MB',
        hint: 'Use docker images to see all available images'
      },
      {
        id: 'step-4-run',
        order: 4,
        instruction: 'Run your custom image, mapping port 3000 on host to port 3000 in container',
        expectedCommand: 'docker run -d -p 3000:3000 my-node-app:latest',
        expectedOutput: 'b2c3d4e5f6g7',
        hint: 'Use docker run with -p 3000:3000 to map the ports'
      },
      {
        id: 'step-5-tag',
        order: 5,
        instruction: 'Tag your image for pushing to a registry (username/my-node-app:v1)',
        expectedCommand: 'docker tag my-node-app:latest username/my-node-app:v1',
        expectedOutput: '',
        hint: 'Use docker tag to create an additional tag for the same image'
      }
    ],
    hints: [
      'The -t flag in docker build specifies the image tag',
      'The . at the end of build command specifies the build context',
      'You can have multiple tags for the same image'
    ],
    commonErrors: [
      {
        errorPattern: 'Cannot locate specified Dockerfile',
        explanation: 'Dockerfile is not in the build context',
        solution: 'Ensure Dockerfile exists in the directory you are building from'
      },
      {
        errorPattern: 'failed to solve',
        explanation: 'There is an error in your Dockerfile syntax',
        solution: 'Check Dockerfile syntax - each instruction should be on its own line'
      }
    ],
    validation: [
      { type: 'command', criteria: 'docker build', errorMessage: 'Build the Docker image' },
      { type: 'command', criteria: 'docker images', errorMessage: 'Verify the image was created' },
      { type: 'command', criteria: 'docker run', errorMessage: 'Run your custom image' },
      { type: 'command', criteria: 'docker tag', errorMessage: 'Tag the image for registry' }
    ]
  },
  {
    id: 'exercise-03-multi-container',
    moduleId: 'module-04-compose',
    title: 'Multi-Container Application',
    objective: 'Deploy a WordPress site with MySQL database using Docker Compose.',
    steps: [
      {
        id: 'step-1-compose-file',
        order: 1,
        instruction: 'Create a docker-compose.yml file with WordPress and MySQL services. WordPress should use port 8080:80, depend on db, and have environment variables. MySQL should have a volume for data persistence.',
        expectedCommand: 'docker-compose',
        expectedOutput: 'docker-compose.yml validated',
        hint: 'Define two services: wordpress and db. Use depends_on for startup order.'
      },
      {
        id: 'step-2-start',
        order: 2,
        instruction: 'Start the multi-container application in detached mode',
        expectedCommand: 'docker-compose up -d',
        expectedOutput: 'Creating network "app_default" with the default driver\nCreating volume "app_db_data" with default driver\nCreating app_db_1 ... done\nCreating app_wordpress_1 ... done',
        hint: 'Use docker-compose up -d to start all services in the background'
      },
      {
        id: 'step-3-verify',
        order: 3,
        instruction: 'Check the status of running services',
        expectedCommand: 'docker-compose ps',
        expectedOutput: 'NAME                IMAGE               STATUS              PORTS\napp_db_1            mysql:8.0           Up 2 minutes        3306/tcp\napp_wordpress_1     wordpress:latest    Up 2 minutes        0.0.0.0:8080->80/tcp',
        hint: 'Use docker-compose ps to see running services'
      },
      {
        id: 'step-4-logs',
        order: 4,
        instruction: 'View logs from the WordPress service',
        expectedCommand: 'docker-compose logs wordpress',
        expectedOutput: 'wordpress_1  | WordPress not found in /var/www/html - copying now...',
        hint: 'Use docker-compose logs followed by the service name'
      },
      {
        id: 'step-5-cleanup',
        order: 5,
        instruction: 'Stop and remove all services and volumes',
        expectedCommand: 'docker-compose down -v',
        expectedOutput: 'Stopping app_wordpress_1 ... done\nStopping app_db_1 ... done\nRemoving app_wordpress_1 ... done\nRemoving app_db_1 ... done\nRemoving network app_default\nRemoving volume app_db_data',
        hint: 'Use docker-compose down -v to remove services and volumes'
      }
    ],
    hints: [
      'The -v flag removes volumes along with containers',
      'Service names in compose become hostnames for communication',
      'depends_on ensures startup order but not readiness'
    ],
    commonErrors: [
      {
        errorPattern: 'port is already allocated',
        explanation: 'Port 8080 is already in use',
        solution: 'Change the host port in docker-compose.yml to something else like 8081'
      },
      {
        errorPattern: 'Service',
        explanation: 'The db service failed to start',
        solution: 'Check that MySQL environment variables are set correctly'
      }
    ],
    validation: [
      { type: 'command', criteria: 'docker-compose up', errorMessage: 'Start the application stack' },
      { type: 'command', criteria: 'docker-compose ps', errorMessage: 'Verify services are running' },
      { type: 'command', criteria: 'docker-compose logs', errorMessage: 'Check the service logs' },
      { type: 'command', criteria: 'docker-compose down', errorMessage: 'Clean up the resources' }
    ]
  }
]
