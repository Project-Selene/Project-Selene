#See https://aka.ms/containerfastmode to understand how Visual Studio uses this Dockerfile to build your images for faster debugging.

FROM --platform=$TARGETPLATFORM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:11.0 AS dependencies

# Install NodeJS
RUN apt-get update && \
    apt-get install -y ca-certificates curl gnupg && \
    mkdir -p /etc/apt/keyrings && \
    curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
    && rm -rf /var/lib/apt/lists/*
ARG NODE_MAJOR=24
RUN echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_$NODE_MAJOR.x nodistro main" | tee /etc/apt/sources.list.d/nodesource.list && \
    apt-get update && \
    apt-get install nodejs -y \
    && rm -rf /var/lib/apt/lists/*

FROM dependencies AS build
    
WORKDIR /src/backend
COPY ["backend/src/Application/Application.csproj", "src/Application/"]
COPY ["backend/src/Discord/Discord.csproj", "src/Discord/"]
COPY ["backend/src/Domain/Domain.csproj", "src/Domain/"]
COPY ["backend/src/Infrastructure/Infrastructure.csproj", "src/Infrastructure/"]
COPY ["backend/src/Web/Web.csproj", "src/Web/"]
COPY ["backend/Directory.Build.props", "backend/Directory.Packages.props", "backend/global.json", "backend/.config", "./"]
ARG TARGETARCH
RUN dotnet tool restore
RUN dotnet restore -a $TARGETARCH "src/Web/Web.csproj"

WORKDIR /src/frontend
COPY ["frontend/modloader/package.json", "frontend/modloader/tsconfig.json",  "modloader/"]
RUN mkdir modloader/src/ && touch modloader/src/index.ts
COPY ["frontend/ui/package.json", "ui/"]
COPY ["frontend/api/package.json", "api/"]
COPY ["frontend/package.json", "frontend/package-lock.json", "./"]
RUN npm ci --ignore-scripts
COPY frontend/ .
RUN npm rebuild
WORKDIR /src/frontend/modloader
RUN npm run build
WORKDIR /src/frontend/ui
RUN npm run build


WORKDIR /src/backend
COPY backend/ .

WORKDIR /src/backend/src/Web
ARG TARGETARCH
RUN dotnet publish "Web.csproj" -a $TARGETARCH -c Release -o /app/publish \
    && cp -r /src/frontend/ui/build/* /app/publish/wwwroot/

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["/app/ProjectSelene.Web"]
