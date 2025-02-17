# Brightspot Quick Start

Project template to get a bare-bones instance of Brightspot up and running on a local machine.

## Prerequisites

* Java 11
* Docker

## Installation

To compile the project, start the web services, and open your browser, run: 

### Mac OS

```shell
./gradlew
docker compose up -d
open http://localhost/cms
```

### Windows

#### Command Prompt (cmd.exe)

```shell
gradlew.bat
docker compose up -d
start http://localhost/cms
```

#### Windows PowerShell (powershell.exe)

```shell
.\gradlew.bat
docker compose up -d
Start-Process http://localhost/cms
```

> **💡️ Note:** It will take a few seconds before the CMS is available. Just refresh the page until you see the login screen.

## Logs

To view the Tomcat logs, run:

```shell
docker compose logs -f --tail=1000 tomcat
```


## Shutdown

To shut down the web services, run:

```shell
docker compose stop
```

