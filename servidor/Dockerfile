FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["PagueZero.csproj", "."]
RUN dotnet restore "./PagueZero.csproj"
COPY . .
RUN dotnet publish "./PagueZero.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
USER root
RUN mkdir -p /data/uploads /home/app/.aspnet/DataProtection-Keys \
    && chown -R $APP_UID /data /home/app/.aspnet
USER $APP_UID
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "PagueZero.dll"]
