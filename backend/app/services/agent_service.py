import asyncio
from app.websocket.websocket_manager import manager
from app.services.composio_service import (
    create_github_issue,
    trigger_github_workflow,
    send_slack_message,
    create_jira_ticket,
    trigger_aws_ec2_restart
)

async def execute_command(parsed_command):
    action = parsed_command.action
    service = parsed_command.service
    env = parsed_command.environment

    try:
        if action == "deploy":
            await manager.broadcast(f"Triggering true GitHub Actions deployment for {service}...")
            trigger_github_workflow(workflow_name="deploy.yml")
            await manager.broadcast("Deployment pipeline successfully triggered!")
            send_slack_message(f"🚀 Deployment triggered for {service} in {env} via AI Voice Copilot.")

        elif action == "rollback":
            await manager.broadcast(f"Triggering rollback CI/CD pipeline for {service}...")
            trigger_github_workflow(workflow_name="rollback.yml")
            await manager.broadcast("Rollback successfully triggered!")
            send_slack_message(f"⚠️ Rollback triggered for {service} via Voice Command.")

        elif action == "create_issue":
            await manager.broadcast(f"Creating GitHub Issue for {service}...")
            issue_title = f"{service} Issue ({env})" if service != "unknown" else "System Issue"
            issue_body = f"Automated issue created by AI Copilot.\n\nTarget Service: {service}\nEnvironment: {env}"
            create_github_issue(issue_title, issue_body)
            await manager.broadcast("Github issue created")

        elif action == "create_jira_ticket":
            await manager.broadcast(f"Creating Jira Ticket for {service}...")
            create_jira_ticket(f"DevOps Request: {service}", f"Action required for {service} in {env}.")
            await manager.broadcast("Jira ticket successfully created!")

        elif action == "send_slack_alert":
            await manager.broadcast("Sending Slack Broadcast...")
            send_slack_message(f"📢 AI Copilot Alert regarding {service} in {env}")
            await manager.broadcast("Slack message sent!")

        elif action == "restart_aws_server":
            await manager.broadcast(f"Triggering AWS EC2 Restart for {service}...")
            trigger_aws_ec2_restart()
            await manager.broadcast("AWS Server reboot initiated!")

        else:
            await manager.broadcast(f"Unrecognized action: '{action}'. Please explicitly define intent.")
    except Exception as e:
        await manager.broadcast(f"API Execution Error: {str(e)}")