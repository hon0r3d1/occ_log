<%@ Language="VBScript" %>
<html>
<head>
    <title>Server Information</title>
</head>
<body>
    <h1>Server Information</h1>
    <table border="1" cellpadding="5" cellspacing="0">
        <tr>
            <th>Property</th>
            <th>Value</th>
        </tr>
        <tr>
            <td>Server Name</td>
            <td><%= Server.ServerName %></td>
        </tr>
        <tr>
            <td>IP Address</td>
            <td><%= Request.ServerVariables("REMOTE_ADDR") %></td>
        </tr>
        <tr>
            <td>Current Time</td>
            <td><%= Now() %></td>
        </tr>
        <tr>
            <td>Script Name</td>
            <td><%= Request.ServerVariables("SCRIPT_NAME") %></td>
        </tr>
        <tr>
            <td>Request Method</td>
            <td><%= Request.ServerVariables("REQUEST_METHOD") %></td>
        </tr>
        <tr>
            <td>Protocol</td>
            <td><%= Request.ServerVariables("SERVER_PROTOCOL") %></td>
        </tr>
        <tr>
            <td>Server Software</td>
            <td><%= Request.ServerVariables("SERVER_SOFTWARE") %></td>
        </tr>
        <tr>
            <td>Request Time</td>
            <td><%= Request.ServerVariables("TIME_REQUEST") %></td>
        </tr>
    </table>
</body>
</html>
