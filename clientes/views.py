from django.shortcuts import render, redirect, get_object_or_404
from .models import Cliente
from .forms import ClienteForm, RegisterForm
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter, landscape
import datetime
from django.contrib.auth.decorators import login_required
from django.contrib.auth import logout
from django.db.models import Q



@login_required
def create_cliente(request):
    if request.method == 'POST':
        form = ClienteForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('cliente_list')
    else:
        form = ClienteForm()
    return render(request, 'clientes/cliente_form.html', {'form': form})

def cliente_list(request):
    query = request.GET.get("q")
    if query:
        clientes = Cliente.objects.filter(
            Q(nombre__icontains=query) | Q(apellidos__icontains=query)
        )
    else:
     clientes = Cliente.objects.all()
    return render(request, 'clientes/cliente_list.html', {'clientes': clientes})

@login_required
def delete_cliente(request, pk):
    cliente = get_object_or_404(Cliente, pk=pk)
    if request.method == 'POST':
        cliente.delete()
        return redirect('cliente_list')
    return render(request, 'clientes/cliente_confirm_delete.html', {'cliente': cliente})

@login_required
def update_cliente(request, pk):
    cliente = get_object_or_404(Cliente, pk=pk)
    if request.method == 'POST':
        form = ClienteForm(request.POST, instance=cliente)
        if form.is_valid():
            form.save()
            return redirect('cliente_list')
    else:
        form = ClienteForm(instance=cliente)
    return render(request, 'clientes/cliente_form.html', {'form': form, 'cliente': cliente})

def generar_pdf_cliente(request):
    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = 'inline; filename="clientes.pdf"'
    
    pdf = canvas.Canvas(response, pagesize=letter)
    pdf.setTitle("Reporte de clientes")

    width, height = letter
    pdf.setFont("Helvetica-Bold", 16)
    texto = "Lista de clientes"
    pdf.drawString(100, height - 40, texto)

    x_inicial = 100
    y = height - 80
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(100, y, "Nombre")
    pdf.drawString(250, y, "Apellidos")
    pdf.drawString(400, y, "Fecha de nac.")

    y -= 10
    pdf.line(100, y, width - 100, y)

    y -= 20
    query = request.GET.get("q")
    if query:
            clientes = Cliente.objects.filter(
                Q(nombre__icontains=query) | Q(apellidos__icontains=query)
            ) 
    else:
        clientes = Cliente.objects.all()
    for cliente in clientes:
        pdf.drawString(100, y, cliente.nombre)
        pdf.drawString(250, y, cliente.apellidos)
        pdf.drawString(400, y, cliente.fecha_nac.strftime("%d-%m-%y"))
        y -= 20 

    fecha_generacion = datetime.date.today().strftime("%d-%m-%y")
    pdf.drawString(30,20, f"Fecha de generacion: {fecha_generacion}")

    pdf.showPage()
    pdf.save()
    return response

def register(request):
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('login')  
    else:
        form = RegisterForm()
    return render(request, 'registration/register.html', {'form': form})

def logout_view(request):
    logout(request)
    return redirect('login')

def index(request):
    return render(request, 'clientes/index.html')