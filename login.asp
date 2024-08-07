<%@ Language="VBScript" %>
<%
Response.Buffer = True
Response.ContentType = "application/json"

Dim conn, connString, rs, sql, userList, user, loggedIn, username, password, foundUser, responseJSON

If Request.ServerVariables("REQUEST_METHOD") = "POST" Then
    username = Request.Form("username")
    password = Request.Form("password")

    Set conn = Server.CreateObject("ADODB.Connection")
    Set rs = Server.CreateObject("ADODB.Recordset")
    Set userList = Server.CreateObject("Scripting.Dictionary")

    connString = "Provider=SQLOLEDB;Data Source=localhost;Initial Catalog=Oppenheimer;User ID=hon0r3d1!;Password=239!=Kachi;"
    conn.Open(connString)

    sql = "SELECT * FROM accounts"
    rs.Open sql, conn

    If Not rs.EOF Then
        Do Until rs.EOF
            Set user = Server.CreateObject("Scripting.Dictionary")
            user("username") = rs("username")
            user("password") = rs("password")
            user("type") = rs("type")
            userList.Add userList.Count + 1, user
            rs.MoveNext
        Loop
    End If

    rs.Close
    conn.Close

    loggedIn = False

    For Each user In userList.Items
        If user("username") = username And user("password") = password Then
            Session("loggedin") = True
            loggedIn = True
            foundUser = user
            foundUser("status") = True
            Exit For
        End If
    Next

    If loggedIn Then
        responseJSON = "{""username"":""" & foundUser("username") & ""","
        responseJSON = responseJSON & """password"":""" & foundUser("password") & ""","
        responseJSON = responseJSON & """type"":""" & foundUser("type") & ""","
        responseJSON = responseJSON & """status"":true}"
    Else
        responseJSON = "{""status"":false}"
    End If

    Response.Write(responseJSON)

    Set user = Nothing
    Set userList = Nothing
    Set rs = Nothing
    Set conn = Nothing
Else
    Response.Write("{""status"":false, ""message"":""Invalid request method""}")
End If
%>
