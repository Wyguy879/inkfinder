// app/api/search/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q'); // The search term (model name or SKU)

  if (!query) {
    return NextResponse.json({ error: 'Missing query parameter' }, { status: 400 });
  }

  try {
    // 1. Search for Printer
    const printer = await prisma.printer.findFirst({
      where: {
        OR: [
          { model_name: { contains: query, mode: 'insensitive' } },
          { brand: { contains: query, mode: 'insensitive' } }
        ]
      }
    });

    // 2. Search for Cartridge (SKU)
    const cartridge = await prisma.cartridge.findFirst({
      where: {
        OR: [
          { sku: { contains: query, mode: 'insensitive' } },
          { brand: { contains: query, mode: 'insensitive' } }
        ]
      }
    });

    // 3. Get Compatible Cartridges if Printer found
    let compatibleCartridges = [];
    if (printer) {
      compatibleCartridges = await prisma.cartridge.findMany({
        where: {
          printers: {
            some: { id: printer.id }
          }
        }
      });
    }

    // 4. Get Price Data (Simulated for now)
    // In a real app, you would fetch this from Amazon/HP APIs here
    const priceData = compatibleCartridges.map(c => ({
      ...c,
      price: Math.floor(Math.random() * 50) + 10, // Mock price
      retailer: "Amazon"
    }));

    return NextResponse.json({
      printer,
      cartridge,
      compatibleCartridges: priceData
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
